import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();

// ✅ CORS — КРИТИЧНО для iframe
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// 🔗 Cloudflare Worker
const WORKER_URL = "https://poll-iframe.kitteechftm.workers.dev/";

// ===== GET результаты =====
app.get("/poll", async (req, res) => {
  try {
    const r = await fetch(WORKER_URL);
    const data = await r.json();

    res.setHeader("Content-Type", "application/json");
    res.status(200).json(data);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Proxy GET error" });
  }
});

// ===== POST голос =====
app.post("/poll", async (req, res) => {
  try {
    const r = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });

    const text = await r.text();
    res.status(200).send(text);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Proxy POST error" });
  }
});

// ===== health check =====
app.get("/", (req, res) => {
  res.send("Proxy is alive 🚀");
});

// ===== Render PORT =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Proxy running on port", PORT);
});
