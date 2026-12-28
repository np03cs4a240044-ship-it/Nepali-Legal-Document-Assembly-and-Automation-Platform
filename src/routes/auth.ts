import bcrypt from "bcryptjs";
import { Router } from "express";
import { createToken, requireAuth } from "../auth.js";
import { pool } from "../db.js";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.includes("@")) {
    res.status(400).json({ error: "Name and a valid email are required" });
    return;
  }
  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    res.status(400).json({ error: "Password must be 8 to 72 characters" });
    return;
  }

  // The password is stored only as a hash. The role is never taken from the request.
  const hash = await bcrypt.hash(password, 12);
  try {
    const { rows } = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, role",
      [name.trim(), email.trim().toLowerCase(), hash],
    );
    res.status(201).json({ user: rows[0], token: createToken(rows[0].id) });
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      res.status(409).json({ error: "That email is already registered" });
      return;
    }
    throw err;
  }
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }
  const { rows } = await pool.query(
    "SELECT id, name, email, role, password_hash FROM users WHERE lower(email) = $1 AND is_active",
    [email.trim().toLowerCase()],
  );
  const found = rows[0];
  if (!found || !(await bcrypt.compare(password, found.password_hash))) {
    res.status(401).json({ error: "Wrong email or password" });
    return;
  }
  const { password_hash: _, ...user } = found;
  res.json({ user, token: createToken(user.id) });
});

authRouter.get("/me", requireAuth, (_req, res) => {
  res.json({ user: res.locals.user });
});
