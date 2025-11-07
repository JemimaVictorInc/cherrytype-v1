const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  const hasKey = Boolean(process.env.OPENAI_API_KEY);
  res.json({ ok: hasKey, provider: hasKey ? "openai" : null, timestamp: Date.now() });
});

// Chat route
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { messages = [], systemPrompt = "You are Cheri, a friendly typesetting assistant.", temperature = 0.7 } = req.body || {};
    const key = process.env.OPENAI_API_KEY;
    if (!key) return res.status(400).json({ error: "No OPENAI_API_KEY in .env" });

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: systemPrompt }, ...messages],
        temperature,
        max_tokens: 500,
      }),
    });
    if (!r.ok) return res.status(r.status).json({ error: "OpenAI error", detail: await r.text() });
    const data = await r.json();
    res.json({ text: data?.choices?.[0]?.message?.content ?? "(no response)" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e?.message ?? "Server error" });
  }
});

const PORT = 5175;
app.listen(PORT, () => console.log(`[api] listening on http://localhost:${PORT}`));
