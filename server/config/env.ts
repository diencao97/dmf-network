import { z } from "zod";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(8787),
  DATABASE_URL: z.string().url().optional(),
  DATABASE_ENABLE_SSL: z.enum(["true", "false"]).default("false").transform((value) => value === "true"),
  JWT_SECRET: z.string().min(32).optional(),
  CORS_ORIGIN: z.string().default("http://127.0.0.1:5173"),
  STORAGE_ENDPOINT: z.string().url().optional(),
  STORAGE_BUCKET: z.string().optional(),
  STORAGE_ACCESS_KEY_ID: z.string().optional(),
  STORAGE_SECRET_ACCESS_KEY: z.string().optional(),
});

export const env = schema.parse(process.env);

if (env.NODE_ENV === "production" && (!env.DATABASE_URL || !env.JWT_SECRET)) {
  throw new Error("DATABASE_URL and JWT_SECRET are required in production");
}
