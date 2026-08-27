import { generateGeminiReply } from "../server/geminiCore.js";

type ApiRequest = { method?: string; body?: unknown };
type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (value: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

export default async function handler(request: ApiRequest, response: ApiResponse) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") return response.status(405).json({ error: "METHOD_NOT_ALLOWED" });

  try {
    const answer = await generateGeminiReply(
      (request.body ?? {}) as { message?: unknown; history?: unknown },
      process.env.GEMINI_API_KEY,
    );
    return response.status(200).json({ answer });
  } catch (error) {
    const code = error instanceof Error ? error.message : "UNKNOWN_ERROR";
    const status = code === "INVALID_MESSAGE" ? 400 : code === "API_KEY_MISSING" ? 503 : 502;
    return response.status(status).json({ error: code });
  }
}
