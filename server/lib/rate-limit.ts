import type { RequestHandler } from "express";
import crypto from "node:crypto";
import { requireDb } from "../db/client.js";

const fallbackBuckets = new Map<string, { count: number; resetAt: number }>();
export const authRateLimit = (limit = 10, windowMs = 60_000): RequestHandler => async (req, res, next) => {
  const rawKey = `${req.ip}:${req.path}`;
  const key = crypto.createHash("sha256").update(rawKey).digest("hex");
  try {
    if (process.env.DATABASE_URL) {
      const { pool } = requireDb();
      await pool.query("INSERT INTO rate_limit_buckets (bucket_key,request_count,reset_at) VALUES (?,1,DATE_ADD(CURRENT_TIMESTAMP, INTERVAL ? SECOND)) ON DUPLICATE KEY UPDATE request_count=IF(reset_at<=CURRENT_TIMESTAMP,1,request_count+1),reset_at=IF(reset_at<=CURRENT_TIMESTAMP,DATE_ADD(CURRENT_TIMESTAMP, INTERVAL ? SECOND),reset_at)", [key, windowMs / 1000, windowMs / 1000]);
      const [rows] = await pool.query("SELECT request_count AS requestCount,reset_at AS resetAt FROM rate_limit_buckets WHERE bucket_key=?", [key]);
      const row = Array.isArray(rows) ? rows[0] as any : undefined;
      if (row && Number(row.requestCount) > limit) { res.setHeader("Retry-After", Math.ceil((new Date(row.resetAt).getTime() - Date.now()) / 1000)); return res.status(429).json({ error: { code: "RATE_LIMITED", message: "Quá nhiều yêu cầu, vui lòng thử lại sau." } }); }
      return next();
    }
    const now = Date.now();
    for (const [entryKey, entry] of fallbackBuckets) if (entry.resetAt <= now) fallbackBuckets.delete(entryKey);
    const current = fallbackBuckets.get(key);
    if (!current || current.resetAt <= now) { fallbackBuckets.set(key, { count: 1, resetAt: now + windowMs }); return next(); }
    if (current.count >= limit) { res.setHeader("Retry-After", Math.ceil((current.resetAt - now) / 1000)); return res.status(429).json({ error: { code: "RATE_LIMITED", message: "Quá nhiều yêu cầu, vui lòng thử lại sau." } }); }
    current.count += 1;
    next();
  } catch { res.status(503).json({ error: { code: "RATE_LIMIT_UNAVAILABLE", message: "Không thể kiểm tra giới hạn bảo mật, vui lòng thử lại sau." } }); }
};
