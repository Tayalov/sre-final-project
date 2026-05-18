const express = require("express");
const client = require("prom-client");
const { Client } = require("pg");

const app = express();
const PORT = 5004;

const register = new client.Registry();
client.collectDefaultMetrics({ register });

// PostgreSQL connection
const db = new Client({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect()
  .then(() => console.log("Postgres connected"))
  .catch(err => console.log("DB error:", err));

app.get("/health", (req, res) => {
  res.json({ service: "order-service", status: "ok" });
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("order-service running on", PORT);
});