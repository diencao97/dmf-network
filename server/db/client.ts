import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";
import { env } from "../config/env.js";
import * as schema from "./schema.js";

export const pool = env.DATABASE_URL ? mysql.createPool(env.DATABASE_URL) : null;
export const db = pool ? drizzle(pool, { schema, mode: "default" }) : null;

export function requireDb() {
  if (!db || !pool) throw new Error("DATABASE_URL is not configured");
  return { db, pool };
}
