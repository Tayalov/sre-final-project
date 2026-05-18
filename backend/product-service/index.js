const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = process.env.PORT || 5000;

const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/metrics", async (req, res) => {
  try {
    res.set("Content-Type", register.contentType);
    res.end(await register.metrics());
  } catch (e) {
    res.status(500).send("metrics error");
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`service running on ${PORT}`);
});