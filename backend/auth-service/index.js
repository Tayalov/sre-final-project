
// const express = require("express");
// const client = require("prom-client");

// const app = express();
// const PORT = 5001;

// const register = new client.Registry();
// client.collectDefaultMetrics({ register });

// app.get("/health", (req, res) => {
//   res.json({ service: "auth-service", status: "ok" });
// });

// app.get("/metrics", async (req, res) => {
//   res.set("Content-Type", register.contentType);
//   res.end(await register.metrics());
// });

// app.listen(PORT, "0.0.0.0", () => {
//   console.log("auth-service running on", PORT);
// });

const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 5001;

/* -------------------- PROMETHEUS -------------------- */
const register = new client.Registry();
client.collectDefaultMetrics({ register });

/* -------------------- HEALTH CHECK -------------------- */
app.get("/health", (req, res) => {
  res.json({
    service: "auth-service",
    status: "ok",
    uptime: process.uptime()
  });
});

/* -------------------- SIMPLE API -------------------- */
app.get("/login", (req, res) => {
  res.json({
    message: "User logged in successfully",
    token: "fake-jwt-token"
  });
});

/* -------------------- METRICS -------------------- */
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

/* -------------------- START SERVER -------------------- */
app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});