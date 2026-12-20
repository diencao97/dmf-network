import assert from "node:assert/strict";
import app from "../app.js";

const server = app.listen(0);
const address = server.address();
if (!address || typeof address === "string") throw new Error("Smoke server did not start");
const base = `http://127.0.0.1:${address.port}`;

const fetchWithTimeout = (url: string, init?: RequestInit) => fetch(url, { ...init, signal: AbortSignal.timeout(5000) });
const health = await fetchWithTimeout(`${base}/health`);
assert.equal(health.status, 200);
assert.equal((await health.json()).ok, true);

const unauthorized = await fetchWithTimeout(`${base}/api/admin/ping`);
assert.equal(unauthorized.status, 401);

const missing = await fetchWithTimeout(`${base}/does-not-exist`);
assert.equal(missing.status, 404);

const register = await fetchWithTimeout(`${base}/api/auth/register`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "smoke@example.com", password: "password123" }) });
if (process.env.DATABASE_URL) assert.notEqual(register.status, 500);
else assert.equal(register.status, 503);

await new Promise<void>((resolve) => server.close(() => resolve()));
console.log("Smoke tests passed: health, auth guard, error handler, database configuration path");
