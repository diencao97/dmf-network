import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATA_BACKEND: z.enum(["sheets", "mysql"]).default("sheets"),
  PORT: z.coerce.number().int().positive().default(8787),
  DATABASE_URL: z.string().url().optional(),
  DATABASE_ENABLE_SSL: z.enum(["true", "false"]).default("false").transform((value) => value === "true"),
  GOOGLE_SHEETS_API_URL: z.string().url().optional(),
  GOOGLE_SHEETS_API_KEY: z.string().min(16).optional(),
  JWT_SECRET: z.string().min(32).optional(),
  CRON_SECRET: z.string().min(16).optional(),
  CORS_ORIGIN: z.string().default("http://127.0.0.1:5173"),
  STORAGE_ENDPOINT: z.string().url().optional(),
  STORAGE_BUCKET: z.string().optional(),
  STORAGE_ACCESS_KEY_ID: z.string().optional(),
  STORAGE_SECRET_ACCESS_KEY: z.string().optional(),
});

export const env = schema.parse(process.env);

const hasSheetsDatabase = Boolean(env.GOOGLE_SHEETS_API_URL && env.GOOGLE_SHEETS_API_KEY);

if (env.NODE_ENV === "production" && (!env.JWT_SECRET || (env.DATA_BACKEND === "sheets" ? !hasSheetsDatabase : !env.DATABASE_URL))) {
  throw new Error("Production requires JWT_SECRET and the configured DATA_BACKEND credentials");
}

if (env.GOOGLE_SHEETS_API_URL && !env.GOOGLE_SHEETS_API_KEY) {
  throw new Error("GOOGLE_SHEETS_API_KEY is required when GOOGLE_SHEETS_API_URL is configured");
}
