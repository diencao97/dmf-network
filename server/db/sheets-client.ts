import { env } from "../config/env.js";

export type SheetTable =
  | "users" | "sessions" | "wallets" | "deposits" | "dmf_orders" | "transactions"
  | "rewards" | "redemptions" | "tasks" | "notifications" | "events" | "staking"
  | "referrals" | "fund" | "content" | "documents" | "system_config" | "audit_logs" | "task_claims";

type SheetRecord = Record<string, unknown>;

function getConfig() {
  if (!env.GOOGLE_SHEETS_API_URL || !env.GOOGLE_SHEETS_API_KEY) {
    throw new Error("Google Sheets database is not configured");
  }
  return { url: env.GOOGLE_SHEETS_API_URL, apiKey: env.GOOGLE_SHEETS_API_KEY };
}

async function callSheet<T>(body: Record<string, unknown>, timeoutMs = 10_000): Promise<T> {
  const { url, apiKey } = getConfig();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...body, apiKey }),
      signal: controller.signal,
    });
    const payload = await response.json() as { ok?: boolean; error?: string; [key: string]: unknown };
    if (!response.ok || payload.ok === false) {
      throw new Error(String(payload.error || `Google Sheets request failed (${response.status})`));
    }
    return payload as T;
  } finally {
    clearTimeout(timeout);
  }
}

export async function sheetHealth() {
  const { url } = getConfig();
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`Google Sheets health check failed (${response.status})`);
  return response.json() as Promise<{ ok: boolean; status?: string }>;
}

export async function sheetRead<T extends SheetRecord = SheetRecord>(table: SheetTable, id?: string) {
  const result = await callSheet<{ data: T[] }>({ action: "read", table, ...(id ? { id } : {}) });
  return result.data;
}

export async function sheetAppend<T extends SheetRecord = SheetRecord>(table: SheetTable, data: T) {
  const result = await callSheet<{ data: T }>({ action: "append", table, data });
  return result.data;
}

export async function sheetUpdate<T extends SheetRecord = SheetRecord>(table: SheetTable, id: string, data: Partial<T>) {
  const result = await callSheet<{ data: T }>({ action: "update", table, id, data });
  return result.data;
}

export async function sheetDelete(table: SheetTable, id: string) {
  return callSheet<{ data: unknown }>({ action: "delete", table, id });
}

export function isSheetsDatabaseConfigured() {
  return env.DATA_BACKEND === "sheets" && Boolean(env.GOOGLE_SHEETS_API_URL && env.GOOGLE_SHEETS_API_KEY);
}
