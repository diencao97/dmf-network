import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import type { RequestHandler } from "express";
import { env } from "../config/env.js";
import { HttpError } from "./errors.js";
import { requireDb } from "../db/client.js";
import { isSheetsDatabaseConfigured } from "../db/sheets-client.js";

export type Role = "MEMBER" | "ADMIN";
export type AuthUser = { id: string; email: string | null; phone?: string | null; role: Role };
if (env.NODE_ENV === "production" && !env.JWT_SECRET) throw new Error("JWT_SECRET is required in production");
const secret = env.JWT_SECRET || "development-only-secret-change-me-32-chars";

export const hashPassword = (password: string) => bcrypt.hash(password, 12);
export const verifyPassword = (password: string, hash: string) => bcrypt.compare(password, hash);
export const issueToken = (user: AuthUser) => jwt.sign(user, secret, { expiresIn: "7d", issuer: "dmf-network", jwtid: crypto.randomUUID() });
export const revokeToken = async (token: string) => { const payload = jwt.decode(token) as { jti?: string; exp?: number } | null; if (!payload?.jti || !payload.exp || !process.env.DATABASE_URL || isSheetsDatabaseConfigured()) return; const { pool } = requireDb(); await pool.query("DELETE FROM revoked_tokens WHERE expires_at <= CURRENT_TIMESTAMP"); await pool.query("INSERT IGNORE INTO revoked_tokens (jti,expires_at) VALUES (?,FROM_UNIXTIME(?))", [payload.jti, payload.exp]); };

export const requireAuth: RequestHandler = async (req, _res, next) => {
  const token = req.cookies?.dmf_session || req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token) return next(new HttpError(401, "Authentication required", "UNAUTHENTICATED"));
  try { const payload = jwt.verify(token, secret, { issuer: "dmf-network" }) as AuthUser & { jti?: string; exp?: number }; if (payload.jti && process.env.DATABASE_URL && !isSheetsDatabaseConfigured()) { const { pool } = requireDb(); const [rows] = await pool.query("SELECT jti FROM revoked_tokens WHERE jti=? AND expires_at > CURRENT_TIMESTAMP", [payload.jti]); if (Array.isArray(rows) && rows.length) throw new Error("revoked"); } (req as any).user = payload; next(); }
  catch { next(new HttpError(401, "Invalid or expired session", "UNAUTHENTICATED")); }
};

export const requireRole = (...roles: Role[]): RequestHandler => (req, _res, next) => {
  const user = (req as any).user as AuthUser | undefined;
  if (!user || !roles.includes(user.role)) return next(new HttpError(403, "Forbidden", "FORBIDDEN"));
  next();
};
