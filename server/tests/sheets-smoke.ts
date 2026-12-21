import { env } from "../config/env.js";
import { sheetHealth, sheetRead } from "../db/sheets-client.js";

if (!env.GOOGLE_SHEETS_API_URL || !env.GOOGLE_SHEETS_API_KEY) {
  throw new Error("Set GOOGLE_SHEETS_API_URL and GOOGLE_SHEETS_API_KEY before running sheets:smoke");
}

const health = await sheetHealth();
if (!health.ok) throw new Error("Google Apps Script health check failed");

const content = await sheetRead("content");
const users = await sheetRead("users");
console.log(JSON.stringify({ ok: true, provider: "google-sheets", contentRows: content.length, userRows: users.length }));
