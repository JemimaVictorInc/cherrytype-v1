export async function askCheri(message: string, autonomy = 50) {
  const systemPrompt =
    "You are Cheri, a warm but sharp typesetting assistant. Keep answers concise. If the user asks for an action, include a short rationale.";
  const res = await fetch("/api/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: [{ role: "user", content: message }],
      systemPrompt,
      temperature: autonomy > 70 ? 0.8 : autonomy < 30 ? 0.3 : 0.6,
    }),
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json() as Promise<{ text: string; latencyMs?: number }>;
}
