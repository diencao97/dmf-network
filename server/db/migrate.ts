import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { requireDb } from "./client.js";

const { pool } = requireDb();
const here = path.dirname(fileURLToPath(import.meta.url));
const migrationDir = path.join(here, "migrations");
const files = (await fs.readdir(migrationDir)).filter((file) => file.endsWith(".sql")).sort();
await pool.query("CREATE TABLE IF NOT EXISTS schema_migrations (id VARCHAR(128) PRIMARY KEY, applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)");
const splitStatements = (sql: string) => sql.split(/;\s*(?=(?:[^']*'[^']*')*[^']*$)/).map(statement => statement.trim()).filter(Boolean);
for (const file of files) {
  const [rows] = await pool.query("SELECT id FROM schema_migrations WHERE id = ?", [file]);
  if (Array.isArray(rows) && rows.length > 0) continue;
  const sql = await fs.readFile(path.join(migrationDir, file), "utf8");
  for (const statement of splitStatements(sql)) await pool.query(statement);
  await pool.query("INSERT INTO schema_migrations (id) VALUES (?)", [file]);
  console.log(`Applied ${file}`);
}
await pool.end();
