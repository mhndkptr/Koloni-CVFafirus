import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { generateGeminiReply } from "./server/geminiCore.js";

const port = Number(process.env.PORT) || 3000;
const distDirectory = fileURLToPath(new URL(".", import.meta.url));
const maxRequestBytes = 100_000;

const mimeTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function sendJson(response: ServerResponse, status: number, body: unknown) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(body));
}

async function readJsonBody(request: IncomingMessage) {
  const chunks: Buffer[] = [];
  let size = 0;

  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > maxRequestBytes) throw new Error("REQUEST_TOO_LARGE");
    chunks.push(buffer);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
  } catch {
    throw new Error("INVALID_JSON");
  }
}

async function handleGemini(request: IncomingMessage, response: ServerResponse) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    sendJson(response, 405, { error: "METHOD_NOT_ALLOWED" });
    return;
  }

  try {
    const body = await readJsonBody(request);
    const answer = await generateGeminiReply(body, process.env.GEMINI_API_KEY);
    sendJson(response, 200, { answer });
  } catch (error) {
    const code = error instanceof Error ? error.message : "UNKNOWN_ERROR";
    const status = code === "INVALID_MESSAGE" || code === "INVALID_JSON"
      ? 400
      : code === "REQUEST_TOO_LARGE"
        ? 413
        : code === "API_KEY_MISSING"
          ? 503
          : 502;
    sendJson(response, status, { error: code });
  }
}

function serveFrontend(pathname: string, response: ServerResponse) {
  let requestedPath: string;
  try {
    requestedPath = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400).end("Bad Request");
    return;
  }

  const relativePath = requestedPath.replace(/^\/+/, "");
  const candidate = resolve(distDirectory, relativePath);
  const isInsideDist = candidate === distDirectory || candidate.startsWith(`${distDirectory}${sep}`);
  const filePath = isInsideDist && existsSync(candidate) && statSync(candidate).isFile()
    ? candidate
    : resolve(distDirectory, "index.html");

  if (!existsSync(filePath)) {
    response.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Frontend build not found. Run npm run build before starting the app.");
    return;
  }

  response.writeHead(200, {
    "Content-Type": mimeTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream",
    "Cache-Control": filePath.endsWith("index.html") ? "no-cache" : "public, max-age=31536000, immutable",
  });
  createReadStream(filePath).pipe(response);
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");

  if (url.pathname === "/api/gemini") {
    await handleGemini(request, response);
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    sendJson(response, 404, { error: "NOT_FOUND" });
    return;
  }

  if (url.pathname === "/server.js" || url.pathname.startsWith("/server/")) {
    sendJson(response, 404, { error: "NOT_FOUND" });
    return;
  }

  serveFrontend(url.pathname, response);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`CV Fafirus server listening on port ${port}`);
});
