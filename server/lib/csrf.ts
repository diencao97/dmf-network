import type { RequestHandler } from "express";
import { timingSafeEqual } from "node:crypto";
import { HttpError } from "./errors.js";

export const csrfProtection: RequestHandler = (req, _res, next) => {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method) || req.path.startsWith("/api/auth/")) return next();
  const cookie = req.cookies?.dmf_csrf;
  const header = req.get("x-csrf-token");
  if (!cookie || !header || cookie.length !== header.length || !timingSafeEqual(Buffer.from(cookie), Buffer.from(header))) return next(new HttpError(403, "CSRF token không hợp lệ", "CSRF_INVALID"));
  next();
};
