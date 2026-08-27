export type ChatRole = "user" | "model";
export type ChatMessage = { role: ChatRole; text: string };

export async function askGemini(message: string, history: ChatMessage[]) {
  const response = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history: history.slice(-20) }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.error ?? `CHAT_API_${response.status}`);
  }
  const data = await response.json();
  if (typeof data?.answer !== "string" || !data.answer.trim()) throw new Error("EMPTY_RESPONSE");
  return data.answer.trim();
}
