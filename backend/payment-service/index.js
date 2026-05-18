const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 5005;

const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.get("/health", (req, res) => {
  res.json({ service: "payment-service", status: "ok" });
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("payment-service running on", PORT);
});