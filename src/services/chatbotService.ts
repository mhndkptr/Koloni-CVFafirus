export type ChatRole = "user" | "model";
export type ChatMessage = { role: ChatRole; text: string };

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000")
  .trim()
  .replace(/\/$/, "");

export async function askChatbot(message: string, history: ChatMessage[]) {
  const response = await fetch(`${API_BASE_URL}/api/v1/chatbot`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history: history.slice(-20) }),
  });

  if (!response.ok) {
    throw new Error(`CHAT_API_${response.status}`);
  }

  const data = (await response.json()) as { answer?: unknown };
  if (typeof data.answer !== "string" || !data.answer.trim()) {
    throw new Error("EMPTY_RESPONSE");
  }

  return data.answer.trim();
}
