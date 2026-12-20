import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./server/db/schema.ts",
  out: "./server/db/migrations/generated",
  dialect: "mysql",
  dbCredentials: { url: process.env.DATABASE_URL || "mysql://placeholder:placeholder@localhost:3306/dmf" },
});
