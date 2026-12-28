import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { pool } from "./db.js";

const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("JWT_SECRET is missing from .env");

export function createToken(userId: number) {
  return jwt.sign({ userId }, secret!, { expiresIn: "1d" });
}

// Lets a request through only if it has a valid token for an active account.
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  let userId: number;
  try {
    userId = (jwt.verify(token ?? "", secret!) as { userId: number }).userId;
  } catch {
    res.status(401).json({ error: "Please log in" });
    return;
  }
  const { rows } = await pool.query(
    "SELECT id, name, email, role FROM users WHERE id = $1 AND is_active",
    [userId],
  );
  if (!rows[0]) {
    res.status(401).json({ error: "Please log in" });
    return;
  }
  res.locals.user = rows[0];
  next();
}
