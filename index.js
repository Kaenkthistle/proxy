import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

// Твой Cloudflare Worker URL
const WORKER_URL = "https://poll-iframe.kitteechftm.workers.dev/";

app.get("/poll", async (req, res) => {
  try {
    const r = await fetch(WORKER_URL);
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).send("Proxy error: " + e.message);
  }
});

app.post("/poll", async (req, res) => {
  try {
    const r = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });
    res.send(await r.text());
  } catch (e) {
    res.status(500).send("Proxy error: " + e.message);
  }
});

// Railway использует process.env.PORT
app.listen(process.env.PORT || 3000, () => {
  console.log("Proxy running");
});
