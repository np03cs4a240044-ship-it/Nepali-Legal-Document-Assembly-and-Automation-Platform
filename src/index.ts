import express from "express";
import { pool } from "./db.js";
import { authRouter } from "./routes/auth.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRouter);

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch {
    res.status(503).json({ status: "error", database: "unreachable" });
  }
});

app.get("/api/templates", async (_req, res) => {
  const { rows } = await pool.query(
    "SELECT id, name, doc_type, language_pair FROM templates WHERE is_active ORDER BY id",
  );
  res.json(rows);
});

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`API on http://localhost:${port}`));
