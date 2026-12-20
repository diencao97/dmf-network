import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { env } from "../config/env.js";
import * as schema from "./schema.js";

function createPool(databaseUrl: string) {
  const url = new URL(databaseUrl);
  const hostRequiresTls = url.hostname.endsWith("tidbcloud.com");
  const urlRequiresTls = ["required", "verify_ca", "verify_identity"].includes((url.searchParams.get("ssl-mode") || "").toLowerCase());
  return mysql.createPool({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
    ssl: env.DATABASE_ENABLE_SSL || hostRequiresTls || urlRequiresTls
      ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
      : undefined,
    waitForConnections: true,
    connectionLimit: 10,
  });
}

export const pool = env.DATABASE_URL ? createPool(env.DATABASE_URL) : null;
export const db = pool ? drizzle(pool, { schema, mode: "default" }) : null;

export function requireDb() {
  if (!db || !pool) throw new Error("DATABASE_URL is not configured");
  return { db, pool };
}
