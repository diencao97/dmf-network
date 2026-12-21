import type { Express, Request, Response, NextFunction } from "express";
import { randomUUID, createHash } from "node:crypto";
import { env } from "../config/env.js";
import { HttpError } from "../lib/errors.js";
import { requireAuth, requireRole, hashPassword, verifyPassword, issueToken, type AuthUser } from "../lib/auth.js";
import { sheetAppend, sheetRead, sheetUpdate, type SheetTable } from "../db/sheets-client.js";

type Row = Record<string, any>;

const now = () => new Date().toISOString();
const id = () => randomUUID();
const number = (value: unknown) => Number(value || 0);

async function rows(table: SheetTable) {
  return sheetRead<Row>(table);
}

async function one(table: SheetTable, recordId: string) {
  const result = await sheetRead<Row>(table, recordId);
  return result[0];
}

async function findUser(identifier: string) {
  const value = identifier.toLowerCase();
  const users = await rows("users");
  return users.find((user) => String(user.email || "").toLowerCase() === value || String(user.phone || "") === identifier);
}

function setSession(res: Response, user: AuthUser) {
  res.cookie("dmf_session", issueToken(user), {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.cookie("dmf_csrf", randomUUID(), {
    httpOnly: false,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

async function getWallet(userId: string) {
  return (await rows("wallets")).find((wallet) => String(wallet.user_id) === userId) || {
    id: id(), user_id: userId, vnd_balance: 0, dmf_balance: 0, admf_balance: 0, vdmf_balance: 0,
  };
}

async function saveWallet(wallet: Row) {
  const existing = await one("wallets", String(wallet.id));
  if (existing) return sheetUpdate("wallets", String(wallet.id), wallet);
  return sheetAppend("wallets", { ...wallet, updated_at: now() });
}

async function getCampaign() {
  const content = await rows("content");
  const record = content.filter((item) => item.section === "campaign").sort((a, b) => String(b.updated_at || "").localeCompare(String(a.updated_at || "")))[0];
  const fallback = {
    id: "campaign-2027", name: "DMF NETWORK", goalVnd: 120_000_000, raisedVnd: 0,
    totalSupplyDmf: 100_000, soldDmf: 0, unitPriceVnd: 1_000, status: "ACTIVE",
    startDate: "2027-01-01", endDate: "2028-01-01",
  };
  if (!record) return fallback;
  try { return { ...fallback, ...JSON.parse(String(record.body || "{}")), id: record.id }; }
  catch { return fallback; }
}

async function saveCampaign(campaign: Row) {
  const content = await rows("content");
  const record = content.find((item) => item.id === campaign.id && item.section === "campaign");
  const data = { section: "campaign", title: campaign.name || "DMF NETWORK", body: JSON.stringify(campaign), status: "PUBLISHED", updated_at: now() };
  if (record) return sheetUpdate("content", String(record.id), data);
  return sheetAppend("content", { id: campaign.id || id(), ...data });
}

function payloadOf(transaction: Row) {
  try { return JSON.parse(String(transaction.reference_id || "{}")); } catch { return {}; }
}

export function registerSheetRoutes(app: Express) {
  app.get(["/ready", "/api/ready"], async (_req, res, next) => {
    try { await rows("content"); res.json({ ok: true, database: true, provider: "google-sheets" }); }
    catch (error) { console.error(error); next(new HttpError(503, "Google Sheets database chưa sẵn sàng", "SHEETS_UNAVAILABLE")); }
  });

  app.post("/api/auth/register", async (req, res, next) => {
    try {
      const { email, phone, password } = req.body || {};
      if ((!email && !phone) || typeof password !== "string" || password.length < 8) throw new HttpError(400, "Email/số điện thoại và mật khẩu hợp lệ là bắt buộc", "INVALID_AUTH_INPUT");
      if (await findUser(String(email || phone))) throw new HttpError(409, "Email hoặc số điện thoại đã được đăng ký", "IDENTIFIER_ALREADY_EXISTS");
      const user = { id: id(), email: email ? String(email).toLowerCase() : null, phone: phone || null, password_hash: await hashPassword(password), role: "MEMBER", status: "ACTIVE", created_at: now(), updated_at: now() };
      await sheetAppend("users", user);
      await sheetAppend("wallets", { id: id(), user_id: user.id, vnd_balance: 0, dmf_balance: 0, admf_balance: 0, vdmf_balance: 0, updated_at: now() });
      const authUser = { id: user.id, email: user.email, phone: user.phone, role: "MEMBER" as const };
      setSession(res, authUser);
      res.status(201).json({ user: authUser });
    } catch (error) { next(error); }
  });

  app.post("/api/auth/login", async (req, res, next) => {
    try {
      const identifier = String(req.body?.email || req.body?.phone || "");
      const record = await findUser(identifier);
      if (!record || !(await verifyPassword(String(req.body?.password || ""), String(record.password_hash || "")))) throw new HttpError(401, "Thông tin đăng nhập không đúng", "INVALID_CREDENTIALS");
      const user = { id: String(record.id), email: record.email || null, phone: record.phone || null, role: record.role === "ADMIN" ? "ADMIN" as const : "MEMBER" as const };
      await sheetAppend("sessions", { id: id(), user_id: user.id, token_hash: createHash("sha256").update(issueToken(user)).digest("hex"), expires_at: new Date(Date.now() + 7 * 86400000).toISOString(), created_at: now() });
      setSession(res, user);
      res.json({ user });
    } catch (error) { next(error); }
  });

  app.get("/api/campaigns/current", async (_req, res, next) => { try { res.json({ campaign: await getCampaign() }); } catch (e) { next(e); } });

  app.get("/api/wallet", requireAuth, async (req, res, next) => { try { res.json({ wallet: await getWallet((req as any).user.id) }); } catch (e) { next(e); } });

  app.post("/api/wallet/deposit-requests", requireAuth, async (req, res, next) => {
    try {
      const amountVnd = number(req.body?.amountVnd);
      if (amountVnd <= 0) throw new HttpError(400, "Số tiền nạp không hợp lệ", "INVALID_AMOUNT");
      const request = { id: id(), user_id: (req as any).user.id, amount_vnd: amountVnd, reference_code: String(req.body?.referenceCode || ""), receipt_url: req.body?.receiptUrl || "", note: req.body?.note || "", status: "PENDING", created_at: now(), updated_at: now() };
      await sheetAppend("deposits", request);
      res.status(201).json({ request: { id: request.id, amountVnd, referenceCode: request.reference_code, status: request.status } });
    } catch (e) { next(e); }
  });

  app.get("/api/wallet/deposit-requests", requireAuth, async (req, res, next) => { try { res.json({ requests: (await rows("deposits")).filter((row) => String(row.user_id) === String((req as any).user.id)) }); } catch (e) { next(e); } });

  app.post("/api/wallet/buy-dmf", requireAuth, async (req, res, next) => {
    try {
      const userId = String((req as any).user.id); const amountDmf = number(req.body?.amountDmf); const key = String(req.body?.idempotencyKey || "");
      if (amountDmf < 10 || amountDmf > 2000 || !key) throw new HttpError(400, "Thông tin mua DMF không hợp lệ", "INVALID_DMF_ORDER");
      const previous = (await rows("transactions")).find((row) => String(row.user_id) === userId && String(row.type) === "BUY_DMF" && String(row.idempotency_key) === key);
      if (previous) return res.json({ order: previous, idempotent: true });
      const campaign = await getCampaign(); const wallet = await getWallet(userId); const amountVnd = amountDmf * number(campaign.unitPriceVnd || 1000);
      if (number(wallet.vnd_balance) < amountVnd) throw new HttpError(409, "Số dư VNĐ không đủ", "INSUFFICIENT_VND");
      wallet.vnd_balance = number(wallet.vnd_balance) - amountVnd; wallet.dmf_balance = number(wallet.dmf_balance) + amountDmf; await saveWallet(wallet);
      campaign.soldDmf = number(campaign.soldDmf) + amountDmf; campaign.raisedVnd = number(campaign.raisedVnd) + amountVnd; await saveCampaign(campaign);
      const transaction = { id: id(), user_id: userId, type: "BUY_DMF", amount: amountDmf, currency: "DMF", reference_id: String(req.body?.campaignId || campaign.id), idempotency_key: key, status: "COMPLETED", created_at: now() };
      await sheetAppend("transactions", transaction); await sheetAppend("dmf_orders", { id: id(), user_id: userId, quantity: amountDmf, amount_vnd: amountVnd, status: "COMPLETED", created_at: now() });
      res.status(201).json({ order: { id: transaction.id, amountDmf, amountVnd, status: transaction.status }, wallet });
    } catch (e) { next(e); }
  });

  app.get("/api/content", requireAuth, async (_req, res, next) => { try { res.json({ state: await contentState() }); } catch (e) { next(e); } });
  app.get("/api/public/content", async (_req, res, next) => { try { res.json({ state: await contentState() }); } catch (e) { next(e); } });

  app.get("/api/admin/state", requireAuth, requireRole("ADMIN"), async (_req, res, next) => {
    try {
      const records = await rows("content");
      const saved = records.find((item) => item.id === "admin-state");
      const state = saved?.body ? JSON.parse(String(saved.body)) : {};
      res.json({ state: { ...state, ...(await contentState()) }, provider: "google-sheets" });
    } catch (e) { next(e); }
  });

  app.put("/api/admin/state", requireAuth, requireRole("ADMIN"), async (req, res, next) => {
    try {
      const body = req.body?.state || {};
      if (JSON.stringify(body).length > 200_000) throw new HttpError(413, "Admin state quá lớn", "ADMIN_STATE_TOO_LARGE");
      const records = await rows("content");
      const data = { section: "admin-state", title: "Admin state", body: JSON.stringify(body), status: "PUBLISHED", updated_at: now() };
      const saved = records.find((item) => item.id === "admin-state");
      if (saved) await sheetUpdate("content", "admin-state", data);
      else await sheetAppend("content", { id: "admin-state", ...data });
      res.json({ ok: true });
    } catch (e) { next(e); }
  });

  app.get("/api/admin/:moduleName", requireAuth, requireRole("ADMIN"), async (req, res, next) => {
    try {
      const tableMap: Record<string, SheetTable> = { rewards: "rewards", tasks: "tasks", notifications: "notifications", notices: "notifications", events: "events", referrals: "referrals", fund: "fund", content: "content", users: "users", wallets: "wallets", transactions: "transactions", deposits: "deposits" };
      const table = tableMap[String(req.params.moduleName)];
      if (!table) return next();
      res.json({ items: await rows(table) });
    } catch (e) { next(e); }
  });

  app.post("/api/checkin/claim", requireAuth, async (req, res, next) => {
    try {
      const userId = String((req as any).user.id); const today = new Date().toISOString().slice(0, 10); const transactions = await rows("transactions");
      if (transactions.some((row) => String(row.user_id) === userId && row.type === "CHECKIN" && String(row.created_at || "").slice(0, 10) === today)) throw new HttpError(409, "Hôm nay bạn đã check-in", "CHECKIN_ALREADY_CLAIMED");
      const reward = 5; const wallet = await getWallet(userId); wallet.vdmf_balance = number(wallet.vdmf_balance) + reward; await saveWallet(wallet); await sheetAppend("transactions", { id: id(), user_id: userId, type: "CHECKIN", amount: reward, currency: "vDMF", reference_id: today, status: "COMPLETED", created_at: now() }); res.status(201).json({ rewardVdmf: reward, streak: 1 });
    } catch (e) { next(e); }
  });

  app.post("/api/tasks/claim", requireAuth, async (req, res, next) => {
    try { const userId = String((req as any).user.id); const taskId = String(req.body?.taskId || ""); const task = (await rows("tasks")).find((row) => String(row.id) === taskId); if (!task || task.status !== "Đang hoạt động") throw new HttpError(404, "Nhiệm vụ không khả dụng", "TASK_NOT_AVAILABLE"); const old = (await rows("transactions")).find((row) => String(row.user_id) === userId && row.type === "TASK_CLAIM" && String(row.reference_id) === taskId); if (old) throw new HttpError(409, "Bạn đã gửi nhiệm vụ này", "TASK_ALREADY_CLAIMED"); const status = task.needs_approval === true || task.needs_approval === "true" ? "PENDING" : "APPROVED"; await sheetAppend("transactions", { id: id(), user_id: userId, type: "TASK_CLAIM", amount: number(task.reward), currency: String(task.reward_unit || "aDMF"), reference_id: taskId, status, created_at: now() }); if (status === "APPROVED") { const wallet = await getWallet(userId); const field = String(task.reward_unit) === "aDMF" ? "admf_balance" : "vdmf_balance"; wallet[field] = number(wallet[field]) + number(task.reward); await saveWallet(wallet); } res.status(201).json({ status, reward: number(task.reward), rewardUnit: task.reward_unit || "aDMF" }); } catch (e) { next(e); }
  });

  app.post("/api/rewards/redeem", requireAuth, async (req, res, next) => {
    try { const userId = String((req as any).user.id); const rewardId = String(req.body?.rewardId || ""); const reward = (await rows("rewards")).find((row) => String(row.id) === rewardId); if (!reward || reward.status !== "Đang bán" || number(reward.stock) <= 0) throw new HttpError(409, "Quyền lợi không khả dụng", "REWARD_NOT_AVAILABLE"); const wallet = await getWallet(userId); if (number(wallet.admf_balance) < number(reward.cost_admf || reward.cost)) throw new HttpError(409, "Số dư aDMF không đủ", "INSUFFICIENT_ADMF"); wallet.admf_balance = number(wallet.admf_balance) - number(reward.cost_admf || reward.cost); await saveWallet(wallet); await sheetUpdate("rewards", rewardId, { stock: number(reward.stock) - 1 }); await sheetAppend("redemptions", { id: id(), user_id: userId, reward_id: rewardId, admf_cost: number(reward.cost_admf || reward.cost), status: "REQUESTED", created_at: now() }); res.status(201).json({ redemption: { rewardId, name: reward.name, costAdmf: number(reward.cost_admf || reward.cost) } }); } catch (e) { next(e); }
  });

  app.post("/api/staking/positions", requireAuth, async (req, res, next) => { try { const userId = String((req as any).user.id); const amountAdmf = number(req.body?.amountAdmf); const lockDays = number(req.body?.lockDays); const wallet = await getWallet(userId); if (amountAdmf < 100 || number(wallet.admf_balance) < amountAdmf) throw new HttpError(409, "Số dư aDMF không đủ hoặc số tiền không hợp lệ", "STAKING_INVALID"); wallet.admf_balance = number(wallet.admf_balance) - amountAdmf; await saveWallet(wallet); const position = { id: id(), user_id: userId, amount_admf: amountAdmf, lock_days: lockDays, daily_rate: 0.002, started_at: now(), status: "ACTIVE" }; await sheetAppend("staking", position); res.status(201).json({ position }); } catch (e) { next(e); } });
  app.get("/api/staking/positions", requireAuth, async (req, res, next) => { try { res.json({ positions: (await rows("staking")).filter((row) => String(row.user_id) === String((req as any).user.id)) }); } catch (e) { next(e); } });

  app.get("/api/referral/me", requireAuth, async (req, res, next) => { try { const userId = String((req as any).user.id); let record = (await rows("referrals")).find((row) => String(row.referrer_id) === userId && row.type === "CODE"); if (!record) { record = { id: id(), referrer_id: userId, type: "CODE", code: `DMF-${randomUUID().replace(/-/g, "").slice(0, 16).toUpperCase()}`, status: "ACTIVE", created_at: now() }; await sheetAppend("referrals", record); } res.json({ referralCode: record.code, events: (await rows("referrals")).filter((row) => String(row.referrer_id) === userId && row.type !== "CODE") }); } catch (e) { next(e); } });
  app.post("/api/referral/record", requireAuth, async (req, res, next) => { try { const userId = String((req as any).user.id); const code = String(req.body?.referralCode || ""); const owner = (await rows("referrals")).find((row) => row.type === "CODE" && String(row.code).toUpperCase() === code.toUpperCase()); if (!owner || String(owner.referrer_id) === userId) throw new HttpError(400, "Mã giới thiệu không hợp lệ", "REFERRAL_NOT_FOUND"); const event = { id: id(), type: "EVENT", referrer_id: owner.referrer_id, referred_user_id: userId, reward_vdmf: 800, status: "PENDING", created_at: now() }; await sheetAppend("referrals", event); res.status(201).json({ event }); } catch (e) { next(e); } });

  app.get("/api/admin/ping", requireAuth, requireRole("ADMIN"), (_req, res) => res.json({ ok: true, provider: "google-sheets" }));
  app.get("/api/admin/deposit-requests", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ requests: await rows("deposits") }); } catch (e) { next(e); } });
  app.post("/api/admin/deposit-requests/:id/:decision", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const request = await one("deposits", String(req.params.id)); if (!request || request.status !== "PENDING") throw new HttpError(409, "Yêu cầu nạp không còn chờ duyệt", "DEPOSIT_NOT_PENDING"); const status = req.params.decision === "approve" ? "APPROVED" : "REJECTED"; await sheetUpdate("deposits", String(request.id), { status, reviewed_by: (req as any).user.id, updated_at: now() }); if (status === "APPROVED") { const wallet = await getWallet(String(request.user_id)); wallet.vnd_balance = number(wallet.vnd_balance) + number(request.amount_vnd); await saveWallet(wallet); } res.json({ ok: true, status }); } catch (e) { next(e); } });

  app.get("/api/admin/tasks", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ items: await rows("tasks") }); } catch (e) { next(e); } });
  app.get("/api/admin/reconciliation", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ accounts: await rows("wallets") }); } catch (e) { next(e); } });
}

async function contentState() {
  const [rewards, tasks, notifications, events, content, fund] = await Promise.all([rows("rewards"), rows("tasks"), rows("notifications"), rows("events"), rows("content"), rows("fund")]);
  return { rewards, tasks, notices: notifications, events, content, fund: fund[0] || { balance_vnd: 0 } };
}
