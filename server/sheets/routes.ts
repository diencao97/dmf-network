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
const LEGACY_SAMPLE_IDS = new Set(["r-ai", "r-credit", "r-601", "r-consult", "t-profile", "t-email", "t-referral", "n-001"]);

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
    totalSupplyDmf: 120_000, soldDmf: 0, unitPriceVnd: 1_000, status: "ACTIVE",
    startDate: "2027-01-01", endDate: "2028-01-01",
  };
  if (!record) return fallback;
  try {
    const configured = JSON.parse(String(record.body || "{}"));
    return { ...fallback, ...configured, totalSupplyDmf: number(configured.totalSupplyDmf || fallback.totalSupplyDmf), id: record.id };
  }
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

  app.post("/api/campaigns/:id/outcome", requireAuth, async (req, res, next) => {
    try {
      const campaign = await getCampaign();
      if (String(campaign.id) !== String(req.params.id)) throw new HttpError(404, "Không tìm thấy chiến dịch", "CAMPAIGN_NOT_FOUND");
      const choice = String(req.body?.choice || "");
      if (choice !== "EXTEND" && choice !== "REFUND") throw new HttpError(400, "Lựa chọn chiến dịch không hợp lệ", "INVALID_CAMPAIGN_OUTCOME");
      const userId = String((req as any).user.id);
      const previous = (await rows("transactions")).find((row) => row.type === "CAMPAIGN_OUTCOME" && String(row.user_id) === userId && String(row.reference_id).includes(`\"campaignId\":\"${campaign.id}\"`));
      if (previous) throw new HttpError(409, "Bạn đã gửi lựa chọn cho chiến dịch này", "CAMPAIGN_OUTCOME_ALREADY_SELECTED");
      const principal = (await rows("transactions")).filter((row) => row.type === "BUY_DMF" && String(row.user_id) === userId && String(row.reference_id) === String(campaign.id)).reduce((sum, row) => sum + number(row.amount) * number(campaign.unitPriceVnd), 0);
      await sheetAppend("transactions", { id: id(), user_id: userId, type: "CAMPAIGN_OUTCOME", amount: principal, currency: "VND", reference_id: JSON.stringify({ campaignId: campaign.id, choice, extensionDays: number(req.body?.extensionDays) || 0 }), status: "REQUESTED", created_at: now() });
      res.status(201).json({ ok: true, choice, principalVnd: principal, status: "REQUESTED" });
    } catch (e) { next(e); }
  });

  app.post("/api/admin/campaigns/:id/extend", requireAuth, requireRole("ADMIN"), async (req, res, next) => {
    try { const campaign = await getCampaign(); const days = Math.max(1, Math.min(365, number(req.body?.extensionDays))); if (String(campaign.id) !== String(req.params.id)) throw new HttpError(404, "Không tìm thấy chiến dịch", "CAMPAIGN_NOT_FOUND"); const end = new Date(String(campaign.endDate)); end.setDate(end.getDate() + days); campaign.endDate = end.toISOString().slice(0, 10); campaign.status = "ACTIVE"; await saveCampaign(campaign); res.json({ ok: true, extensionDays: days, campaign }); } catch (e) { next(e); }
  });

  app.get("/api/admin/campaign-refunds", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { const requests = (await rows("transactions")).filter((row) => row.type === "CAMPAIGN_OUTCOME" && payloadOf(row).choice === "REFUND").map((row) => ({ ...row, campaignId: payloadOf(row).campaignId, choice: payloadOf(row).choice, principalVnd: number(row.amount), interestVnd: 0, refundVnd: number(row.amount) })); res.json({ requests }); } catch (e) { next(e); } });
  app.post("/api/admin/campaign-refunds/:id/approve", requireAuth, requireRole("ADMIN"), async (req, res, next) => {
    try { const request = await one("transactions", String(req.params.id)); if (!request || request.type !== "CAMPAIGN_OUTCOME" || request.status !== "REQUESTED") throw new HttpError(409, "Yêu cầu hoàn tiền không còn chờ duyệt", "REFUND_NOT_REQUESTED"); const details = payloadOf(request); const bought = (await rows("transactions")).filter((row) => row.type === "BUY_DMF" && String(row.user_id) === String(request.user_id) && String(row.reference_id) === String(details.campaignId)); const dmfAmount = bought.reduce((sum, row) => sum + number(row.amount), 0); const wallet = await getWallet(String(request.user_id)); if (number(wallet.dmf_balance) < dmfAmount) throw new HttpError(409, "DMF đã được sử dụng nên không thể hoàn tiền", "REFUND_BALANCE_CONFLICT"); const principal = number(request.amount); const heldDays = Math.max(1, Math.floor((Date.now() - new Date(String(request.created_at || now())).getTime()) / 86_400_000)); const interest = Math.round(principal * 0.12 * heldDays / 365); wallet.vnd_balance = number(wallet.vnd_balance) + principal + interest; wallet.dmf_balance = number(wallet.dmf_balance) - dmfAmount; await saveWallet(wallet); await sheetUpdate("transactions", String(request.id), { status: "PAID", reviewed_by: (req as any).user.id, interest_vnd: interest, refund_vnd: principal + interest, updated_at: now() }); await sheetAppend("transactions", { id: id(), user_id: request.user_id, type: "CAMPAIGN_REFUND", amount: principal + interest, currency: "VND", reference_id: String(details.campaignId), status: "COMPLETED", created_at: now() }); res.json({ ok: true, refundVnd: principal + interest, interestVnd: interest, heldDays }); } catch (e) { next(e); }
  });
  app.post("/api/admin/campaign-refunds/:id/reject", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const request = await one("transactions", String(req.params.id)); if (!request || request.type !== "CAMPAIGN_OUTCOME" || request.status !== "REQUESTED") throw new HttpError(409, "Yêu cầu không còn chờ duyệt", "REFUND_NOT_REQUESTED"); await sheetUpdate("transactions", String(request.id), { status: "REJECTED", reviewed_by: (req as any).user.id, updated_at: now() }); res.json({ ok: true }); } catch (e) { next(e); } });

  app.get("/api/wallet", requireAuth, async (req, res, next) => { try { const wallet = await getWallet((req as any).user.id); res.json({ wallet: { userId: wallet.user_id, vndBalance: number(wallet.vnd_balance), dmfBalance: number(wallet.dmf_balance), admfBalance: number(wallet.admf_balance), vdmfBalance: number(wallet.vdmf_balance) } }); } catch (e) { next(e); } });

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

  app.get("/api/rewards", requireAuth, async (_req, res, next) => {
    try {
      res.setHeader("Cache-Control", "no-store, max-age=0");
      const items = (await rows("rewards"))
        .filter((item) => !LEGACY_SAMPLE_IDS.has(String(item.id)) && String(item.status || "").trim().toUpperCase() !== "ARCHIVED")
        .map((item) => ({ id: item.id, name: item.name, category: item.category, cost: number(item.cost_admf), stock: number(item.stock), status: item.status, description: item.description, image: item.image_url }));
      res.json({ items });
    } catch (e) { next(e); }
  });

  app.get("/api/documents", requireAuth, async (_req, res, next) => {
    try {
      res.setHeader("Cache-Control", "no-store, max-age=0");
      const items = (await rows("documents"))
        .filter((item) => String(item.status || "").trim().toUpperCase() !== "ARCHIVED")
        .map((item) => ({ id: item.id, title: item.title, description: item.description || "", image: item.image_url || "", url: item.url || "", status: item.status }));
      res.json({ items });
    } catch (e) { next(e); }
  });

  app.get("/api/projects", requireAuth, async (_req, res, next) => {
    try {
      res.setHeader("Cache-Control", "no-store, max-age=0");
      const items = (await rows("content"))
        .filter((item) => item.section === "project" && String(item.status || "").trim().toUpperCase() !== "ARCHIVED")
        .map((item) => ({ id: item.id, name: item.title || item.name || "Dự án mới", description: item.body || item.description || "", image: item.image_url || "", url: item.video_url || item.url || item.website || "", status: item.status || "PUBLISHED" }));
      res.json({ items });
    } catch (e) { next(e); }
  });

  app.post("/api/wallet/buy-dmf", requireAuth, async (req, res, next) => {
    try {
      const userId = String((req as any).user.id); const amountDmf = number(req.body?.amountDmf); const key = String(req.body?.idempotencyKey || "");
      if (amountDmf < 10 || amountDmf > 2000 || !key) throw new HttpError(400, "Thông tin mua DMF không hợp lệ", "INVALID_DMF_ORDER");
      const previous = (await rows("transactions")).find((row) => String(row.user_id) === userId && String(row.type) === "BUY_DMF" && String(row.idempotency_key) === key);
      if (previous) return res.json({ order: previous, idempotent: true });
      const campaign = await getCampaign();
      if (number(campaign.soldDmf) + amountDmf > number(campaign.totalSupplyDmf)) throw new HttpError(409, "Số lượng DMF vượt quá tổng cung còn lại", "DMF_SUPPLY_EXCEEDED");
      const wallet = await getWallet(userId); const amountVnd = amountDmf * number(campaign.unitPriceVnd || 1000);
      if (number(wallet.vnd_balance) < amountVnd) throw new HttpError(409, "Số dư VNĐ không đủ", "INSUFFICIENT_VND");
      wallet.vnd_balance = number(wallet.vnd_balance) - amountVnd; wallet.dmf_balance = number(wallet.dmf_balance) + amountDmf; await saveWallet(wallet);
      campaign.soldDmf = number(campaign.soldDmf) + amountDmf; campaign.raisedVnd = number(campaign.raisedVnd) + amountVnd; await saveCampaign(campaign);
      const transaction = { id: id(), user_id: userId, type: "BUY_DMF", amount: amountDmf, currency: "DMF", reference_id: String(req.body?.campaignId || campaign.id), idempotency_key: key, status: "COMPLETED", created_at: now() };
      await sheetAppend("transactions", transaction); await sheetAppend("dmf_orders", { id: id(), user_id: userId, quantity: amountDmf, amount_vnd: amountVnd, status: "COMPLETED", created_at: now() });
      res.status(201).json({ order: { id: transaction.id, amountDmf, amountVnd, status: transaction.status }, wallet });
    } catch (e) { next(e); }
  });

  app.get("/api/content", requireAuth, async (_req, res, next) => { try { res.setHeader("Cache-Control", "no-store, max-age=0"); res.json({ state: await contentState() }); } catch (e) { next(e); } });
  app.get("/api/public/content", async (_req, res, next) => { try { res.setHeader("Cache-Control", "no-store, max-age=0"); res.json({ state: await contentState() }); } catch (e) { next(e); } });

  app.get("/api/admin/state", requireAuth, requireRole("ADMIN"), async (_req, res, next) => {
    try {
      const records = await rows("content");
      const saved = records.find((item) => item.id === "admin-state");
      const parsed = saved?.body ? JSON.parse(String(saved.body)) : {};
      const state = parsed && parsed.__source === "admin" ? parsed : {};
      res.json({ state: { ...state, ...(await contentState()) }, provider: "google-sheets" });
    } catch (e) { next(e); }
  });

  app.put("/api/admin/state", requireAuth, requireRole("ADMIN"), async (req, res, next) => {
    try {
      const body = req.body?.state || {};
      if (JSON.stringify(body).length > 200_000) throw new HttpError(413, "Admin state quá lớn", "ADMIN_STATE_TOO_LARGE");
      const records = await rows("content");
      const data = { section: "admin-state", title: "Admin state", body: JSON.stringify({ ...body, __source: "admin" }), status: "PUBLISHED", updated_at: now() };
      const saved = records.find((item) => item.id === "admin-state");
      if (saved) await sheetUpdate("content", "admin-state", data);
      else await sheetAppend("content", { id: "admin-state", ...data });
      res.json({ ok: true });
    } catch (e) { next(e); }
  });

  app.get("/api/admin/:moduleName", requireAuth, requireRole("ADMIN"), async (req, res, next) => {
    try {
      const tableMap: Record<string, SheetTable> = { rewards: "rewards", tasks: "tasks", notifications: "notifications", notices: "notifications", events: "events", referrals: "referrals", fund: "fund", content: "content", documents: "documents", system_config: "system_config", users: "users", wallets: "wallets", transactions: "transactions", deposits: "deposits" };
      const table = tableMap[String(req.params.moduleName)];
      if (!table) return next();
      res.json({ items: await rows(table) });
    } catch (e) { next(e); }
  });

  app.post("/api/admin/:moduleName", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const table = adminTable(String(req.params.moduleName)); if (!table) return next(); const record = { id: String(req.body?.id || id()), ...req.body, created_at: req.body?.created_at || now(), updated_at: now() }; await sheetAppend(table, record); res.status(201).json({ item: record }); } catch (e) { next(e); } });
  app.put("/api/admin/:moduleName/:id", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const table = adminTable(String(req.params.moduleName)); if (!table) return next(); if (!(await one(table, String(req.params.id)))) throw new HttpError(404, "Không tìm thấy bản ghi", "RECORD_NOT_FOUND"); const item = await sheetUpdate(table, String(req.params.id), { ...req.body, updated_at: now() }); res.json({ item }); } catch (e) { next(e); } });
  app.delete("/api/admin/:moduleName/:id", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const table = adminTable(String(req.params.moduleName)); if (!table) return next(); if (!(await one(table, String(req.params.id)))) throw new HttpError(404, "Không tìm thấy bản ghi", "RECORD_NOT_FOUND"); await sheetUpdate(table, String(req.params.id), { status: "ARCHIVED", updated_at: now() }); res.json({ ok: true }); } catch (e) { next(e); } });

  app.post("/api/checkin/claim", requireAuth, async (req, res, next) => {
    try {
      const userId = String((req as any).user.id); const today = new Date().toISOString().slice(0, 10); const transactions = await rows("transactions");
      if (transactions.some((row) => String(row.user_id) === userId && row.type === "CHECKIN" && String(row.created_at || "").slice(0, 10) === today)) throw new HttpError(409, "Hôm nay bạn đã check-in", "CHECKIN_ALREADY_CLAIMED");
      const reward = 5; const wallet = await getWallet(userId); wallet.vdmf_balance = number(wallet.vdmf_balance) + reward; await saveWallet(wallet); await sheetAppend("transactions", { id: id(), user_id: userId, type: "CHECKIN", amount: reward, currency: "vDMF", reference_id: today, status: "COMPLETED", created_at: now() }); res.status(201).json({ rewardVdmf: reward, streak: 1 });
    } catch (e) { next(e); }
  });

  app.post("/api/tasks/claim", requireAuth, async (req, res, next) => {
    try { const userId = String((req as any).user.id); const taskId = String(req.body?.taskId || ""); const task = (await rows("tasks")).find((row) => String(row.id) === taskId); if (!task || task.status !== "Đang hoạt động") throw new HttpError(404, "Nhiệm vụ không khả dụng", "TASK_NOT_AVAILABLE"); const old = (await rows("task_claims")).find((row) => String(row.user_id) === userId && String(row.task_id) === taskId); if (old) throw new HttpError(409, "Bạn đã gửi nhiệm vụ này", "TASK_ALREADY_CLAIMED"); const status = task.needs_approval === true || task.needs_approval === "true" ? "PENDING" : "APPROVED"; const claim = { id: id(), user_id: userId, task_id: taskId, reward: number(task.reward), reward_unit: String(task.reward_unit || "aDMF"), status, created_at: now(), updated_at: now() }; await sheetAppend("task_claims", claim); if (status === "APPROVED") { const wallet = await getWallet(userId); const field = String(task.reward_unit) === "aDMF" ? "admf_balance" : "vdmf_balance"; wallet[field] = number(wallet[field]) + number(task.reward); await saveWallet(wallet); } res.status(201).json({ status, reward: number(task.reward), rewardUnit: task.reward_unit || "aDMF" }); } catch (e) { next(e); }
  });

  app.post("/api/rewards/redeem", requireAuth, async (req, res, next) => {
    try { const config = getSystemConfig(await rows("system_config"), await rows("content")); if (!config.redemptionEnabled) throw new HttpError(423, "Chức năng đổi quà đang tạm khóa", "REDEMPTION_LOCKED"); const userId = String((req as any).user.id); const rewardId = String(req.body?.rewardId || ""); const reward = (await rows("rewards")).find((row) => String(row.id) === rewardId); if (!reward || reward.status !== "Đang bán" || number(reward.stock) <= 0) throw new HttpError(409, "Quyền lợi không khả dụng", "REWARD_NOT_AVAILABLE"); const wallet = await getWallet(userId); if (number(wallet.admf_balance) < number(reward.cost_admf || reward.cost)) throw new HttpError(409, "Số dư aDMF không đủ", "INSUFFICIENT_ADMF"); wallet.admf_balance = number(wallet.admf_balance) - number(reward.cost_admf || reward.cost); await saveWallet(wallet); await sheetUpdate("rewards", rewardId, { stock: number(reward.stock) - 1 }); await sheetAppend("redemptions", { id: id(), user_id: userId, reward_id: rewardId, admf_cost: number(reward.cost_admf || reward.cost), status: "REQUESTED", created_at: now() }); res.status(201).json({ redemption: { rewardId, name: reward.name, costAdmf: number(reward.cost_admf || reward.cost) } }); } catch (e) { next(e); }
  });

  app.post("/api/wallet/convert-vdmf", requireAuth, async (req, res, next) => { try { const config = getSystemConfig(await rows("system_config"), await rows("content")); if (!config.conversionEnabled) throw new HttpError(423, "Chức năng quy đổi đang tạm khóa", "CONVERSION_LOCKED"); const amount = Math.floor(number(req.body?.amountVdmf)); const ratio = Math.max(1, Math.floor(number(config.vdmfPerAdmf) || 5)); const received = Math.floor(amount / ratio); const valid = received * ratio; if (received <= 0) throw new HttpError(400, `Tối thiểu ${ratio} vDMF`, "INVALID_CONVERSION_AMOUNT"); const wallet = await getWallet(String((req as any).user.id)); if (number(wallet.vdmf_balance) < valid) throw new HttpError(409, "Số dư vDMF không đủ", "INSUFFICIENT_VDMF"); wallet.vdmf_balance = number(wallet.vdmf_balance) - valid; wallet.admf_balance = number(wallet.admf_balance) + received; await saveWallet(wallet); await sheetAppend("transactions", { id: id(), user_id: (req as any).user.id, type: "CONVERT_VDMF_ADMF", amount: valid, currency: "vDMF", reference_id: JSON.stringify({ received, ratio }), status: "COMPLETED", created_at: now() }); res.json({ validVdmf: valid, admfReceived: received, ratio }); } catch (e) { next(e); } });

  app.post("/api/staking/positions", requireAuth, async (req, res, next) => { try { const userId = String((req as any).user.id); const amountAdmf = number(req.body?.amountAdmf); const lockDays = number(req.body?.lockDays); const wallet = await getWallet(userId); if (amountAdmf < 100 || number(wallet.admf_balance) < amountAdmf) throw new HttpError(409, "Số dư aDMF không đủ hoặc số tiền không hợp lệ", "STAKING_INVALID"); wallet.admf_balance = number(wallet.admf_balance) - amountAdmf; await saveWallet(wallet); const position = { id: id(), user_id: userId, amount_admf: amountAdmf, lock_days: lockDays, daily_rate: 0.002, started_at: now(), status: "ACTIVE" }; await sheetAppend("staking", position); res.status(201).json({ position }); } catch (e) { next(e); } });
  app.get("/api/staking/positions", requireAuth, async (req, res, next) => { try { const positions = (await rows("staking")).filter((row) => String(row.user_id) === String((req as any).user.id)).map((row) => ({ id: row.id, amountAdmf: number(row.amount_admf), lockDays: number(row.lock_days), dailyRate: number(row.daily_rate || 0.002), startedAt: row.started_at, endsAt: row.ends_at, status: row.status })); res.json({ positions }); } catch (e) { next(e); } });
  const settleJob = async (req: Request, res: Response, next: NextFunction) => { try { if (!env.CRON_SECRET || req.headers.authorization !== `Bearer ${env.CRON_SECRET}`) throw new HttpError(401, "Cron authorization required", "UNAUTHORIZED"); res.json(await settleSheetsStaking()); } catch (e) { next(e); } };
  app.get("/api/jobs/staking-settle", settleJob);
  app.post("/api/jobs/staking-settle", settleJob);
  app.post("/api/admin/staking/settle", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json(await settleSheetsStaking()); } catch (e) { next(e); } });

  app.get("/api/referral/me", requireAuth, async (req, res, next) => { try { const userId = String((req as any).user.id); let record = (await rows("referrals")).find((row) => String(row.referrer_id) === userId && row.type === "CODE"); if (!record) { record = { id: id(), referrer_id: userId, type: "CODE", code: `DMF-${randomUUID().replace(/-/g, "").slice(0, 16).toUpperCase()}`, status: "ACTIVE", created_at: now() }; await sheetAppend("referrals", record); } const events = (await rows("referrals")).filter((row) => String(row.referrer_id) === userId && row.type !== "CODE").map((row) => ({ id: row.id, inviteeUserId: row.referred_user_id, rewardVdmf: number(row.reward_vdmf), status: row.status, createdAt: row.created_at })); res.json({ referralCode: record.code, events }); } catch (e) { next(e); } });
  app.post("/api/referral/record", requireAuth, async (req, res, next) => { try { const userId = String((req as any).user.id); const code = String(req.body?.referralCode || ""); const allReferrals = await rows("referrals"); const owner = allReferrals.find((row) => row.type === "CODE" && String(row.code).toUpperCase() === code.toUpperCase()); if (!owner || String(owner.referrer_id) === userId) throw new HttpError(400, "Mã giới thiệu không hợp lệ", "REFERRAL_NOT_FOUND"); const existing = allReferrals.find((row) => row.type === "EVENT" && String(row.referred_user_id) === userId); if (existing) return res.json({ event: { id: existing.id, status: existing.status, rewardVdmf: number(existing.reward_vdmf) }, alreadyRecorded: true }); const rewardVdmf = 800; const event = { id: id(), type: "EVENT", referrer_id: owner.referrer_id, referred_user_id: userId, reward_vdmf: rewardVdmf, status: "PAID", created_at: now() }; await sheetAppend("referrals", event); const inviterWallet = await getWallet(String(owner.referrer_id)); inviterWallet.vdmf_balance = number(inviterWallet.vdmf_balance) + rewardVdmf; await saveWallet(inviterWallet); await sheetAppend("transactions", { id: id(), user_id: owner.referrer_id, type: "REFERRAL_REWARD", amount: rewardVdmf, currency: "vDMF", reference_id: String(event.id), status: "COMPLETED", created_at: now() }); res.status(201).json({ event, rewardVdmf, autoQualified: true }); } catch (e) { next(e); } });

  app.get("/api/admin/ping", requireAuth, requireRole("ADMIN"), (_req, res) => res.json({ ok: true, provider: "google-sheets" }));
  app.get("/api/admin/deposit-requests", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ requests: await rows("deposits") }); } catch (e) { next(e); } });
  app.post("/api/admin/deposit-requests/:id/:decision", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const request = await one("deposits", String(req.params.id)); if (!request || request.status !== "PENDING") throw new HttpError(409, "Yêu cầu nạp không còn chờ duyệt", "DEPOSIT_NOT_PENDING"); const status = req.params.decision === "approve" ? "APPROVED" : "REJECTED"; await sheetUpdate("deposits", String(request.id), { status, reviewed_by: (req as any).user.id, updated_at: now() }); if (status === "APPROVED") { const wallet = await getWallet(String(request.user_id)); wallet.vnd_balance = number(wallet.vnd_balance) + number(request.amount_vnd); await saveWallet(wallet); } res.json({ ok: true, status }); } catch (e) { next(e); } });

  app.get("/api/admin/task-claims", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ claims: (await rows("task_claims")).filter((row) => row.status === "PENDING") }); } catch (e) { next(e); } });
  app.post("/api/admin/task-claims/:id/approve", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const claim = await one("task_claims", String(req.params.id)); if (!claim || claim.status !== "PENDING") throw new HttpError(409, "Yêu cầu nhiệm vụ không còn chờ duyệt", "TASK_CLAIM_NOT_PENDING"); const wallet = await getWallet(String(claim.user_id)); const field = String(claim.reward_unit) === "aDMF" ? "admf_balance" : "vdmf_balance"; wallet[field] = number(wallet[field]) + number(claim.reward); await saveWallet(wallet); await sheetUpdate("task_claims", String(claim.id), { status: "APPROVED", reviewed_by: (req as any).user.id, updated_at: now() }); await sheetAppend("transactions", { id: id(), user_id: claim.user_id, type: "TASK_REWARD", amount: number(claim.reward), currency: claim.reward_unit, reference_id: String(claim.id), status: "COMPLETED", created_at: now() }); res.json({ ok: true }); } catch (e) { next(e); } });
  app.post("/api/admin/task-claims/:id/reject", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const claim = await one("task_claims", String(req.params.id)); if (!claim || claim.status !== "PENDING") throw new HttpError(409, "Yêu cầu nhiệm vụ không còn chờ duyệt", "TASK_CLAIM_NOT_PENDING"); await sheetUpdate("task_claims", String(claim.id), { status: "REJECTED", reviewed_by: (req as any).user.id, updated_at: now() }); res.json({ ok: true }); } catch (e) { next(e); } });
  app.post("/api/admin/referral/:id/qualify", requireAuth, requireRole("ADMIN"), async (req, res, next) => { try { const event = await one("referrals", String(req.params.id)); if (!event || event.type !== "EVENT" || event.status !== "PENDING") throw new HttpError(409, "Lượt giới thiệu không còn chờ duyệt", "REFERRAL_NOT_PENDING"); const wallet = await getWallet(String(event.referrer_id)); wallet.vdmf_balance = number(wallet.vdmf_balance) + number(event.reward_vdmf || 800); await saveWallet(wallet); await sheetUpdate("referrals", String(event.id), { status: "PAID", reviewed_by: (req as any).user.id, updated_at: now() }); await sheetAppend("transactions", { id: id(), user_id: event.referrer_id, type: "REFERRAL_REWARD", amount: number(event.reward_vdmf || 800), currency: "vDMF", reference_id: String(event.id), status: "COMPLETED", created_at: now() }); res.json({ ok: true, rewardVdmf: number(event.reward_vdmf || 800) }); } catch (e) { next(e); } });
  app.get("/api/admin/staking", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ config: { enabled: true, dailyRate: 0.002, minAmount: 100, maxAmount: 100000, lockDays: [7, 30, 90], label: "Thưởng tăng trưởng aDMF" }, positions: await rows("staking") }); } catch (e) { next(e); } });
  app.get("/api/admin/referral", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ config: { reward: 800, unit: "vDMF", activationRequired: true, reconciliationDays: 7 }, events: (await rows("referrals")).filter((row) => row.type === "EVENT") }); } catch (e) { next(e); } });

  app.get("/api/admin/tasks", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ items: await rows("tasks") }); } catch (e) { next(e); } });
  app.get("/api/admin/reconciliation", requireAuth, requireRole("ADMIN"), async (_req, res, next) => { try { res.json({ accounts: await rows("wallets") }); } catch (e) { next(e); } });
}

function adminTable(moduleName: string): SheetTable | undefined {
  const map: Record<string, SheetTable> = { rewards: "rewards", tasks: "tasks", notifications: "notifications", notices: "notifications", events: "events", referrals: "referrals", fund: "fund", content: "content", documents: "documents", system_config: "system_config", users: "users", wallets: "wallets", transactions: "transactions", deposits: "deposits", staking: "staking" };
  return map[moduleName];
}

async function settleSheetsStaking() {
  const positions = await rows("staking"); const timestamp = Date.now(); let settled = 0; let totalReward = 0;
  for (const position of positions) {
    if (position.status !== "ACTIVE") continue;
    const last = new Date(String(position.last_settled_at || position.started_at || now())).getTime(); const days = Math.floor((timestamp - last) / 86_400_000); if (days < 1) continue;
    const principal = number(position.amount_admf); const reward = Math.floor(principal * (Math.pow(1.002, days) - 1)); if (reward <= 0) continue;
    const nextAmount = principal + reward; const started = new Date(String(position.started_at || now())).getTime(); const lockDays = number(position.lock_days) || 30; const ends = started + lockDays * 86_400_000; const status = timestamp >= ends ? "COMPLETED" : "ACTIVE";
    await sheetUpdate("staking", String(position.id), { amount_admf: nextAmount, last_settled_at: now(), status }); await sheetAppend("transactions", { id: id(), user_id: position.user_id, type: "STAKING_REWARD", amount: reward, currency: "aDMF", reference_id: String(position.id), status: "COMPLETED", created_at: now() });
    if (status === "COMPLETED") { const wallet = await getWallet(String(position.user_id)); wallet.admf_balance = number(wallet.admf_balance) + nextAmount; await saveWallet(wallet); }
    settled += 1; totalReward += reward;
  }
  return { ok: true, settled, totalReward, provider: "google-sheets" };
}

async function contentState() {
  const [rawRewards, rawTasks, rawNotifications, rawEvents, content, fund, documentRows, configRows] = await Promise.all([rows("rewards"), rows("tasks"), rows("notifications"), rows("events"), rows("content"), rows("fund"), rows("documents"), rows("system_config")]);
  const rewards = rawRewards.filter((item) => !LEGACY_SAMPLE_IDS.has(String(item.id)));
  const tasks = rawTasks.filter((item) => !LEGACY_SAMPLE_IDS.has(String(item.id)));
  const notifications = rawNotifications.filter((item) => !LEGACY_SAMPLE_IDS.has(String(item.id)));
  const events = rawEvents.filter((item) => !LEGACY_SAMPLE_IDS.has(String(item.id)));
  const saved = content.find((item) => item.id === "admin-state");
  let state: Row = {};
  try { const parsed = saved?.body ? JSON.parse(String(saved.body)) : {}; state = parsed && parsed.__source === "admin" ? parsed : {}; } catch (_) { state = {}; }
  const config = getSystemConfig(configRows, content);
  return {
    ...state,
    rewards: rewards.length > 0 ? rewards.map((item) => ({ id: item.id, name: item.name, category: item.category, cost: number(item.cost_admf), stock: number(item.stock), status: item.status, description: item.description, image: item.image_url })) : (state.rewards || []),
    tasks: state.tasks || tasks.map((item) => ({ id: item.id, title: item.title, reward: number(item.reward), type: item.reward_unit, needsApproval: item.needs_approval === true || item.needs_approval === "true", status: item.status, description: item.description })),
    notices: state.notices || notifications.map((item) => ({ id: item.id, title: item.title, body: item.body, audience: item.audience, status: item.status, createdAt: item.created_at })),
    events: state.events || events.map((item) => ({ id: item.id, name: item.name, description: item.description, reward: number(item.reward), startsAt: item.starts_at, endsAt: item.ends_at, status: item.status, image: item.image_url })),
    projects: (state.projects || content.filter((item) => item.section === "project")).map((item: any) => ({
      id: item.id,
      name: item.name || item.title || "Dự án mới",
      description: item.description || item.body || "",
      url: item.video_url || item.url || item.website || null,
      status: item.status || "Coming soon",
      image: item.image || item.image_url || item.logo || null,
    })),
    fund: state.fund || fund[0] || { balance_vnd: 0 },
    content: content.filter((item) => item.id !== "admin-state"),
    documents: [...documentRows, ...content.filter((item) => item.section === "document")].filter((item, index, list) => item.status !== "ARCHIVED" && list.findIndex((candidate) => String(candidate.id) === String(item.id)) === index).map((item) => ({ id: item.id, title: item.title, description: item.description || item.body || "", image: item.image_url || "", url: item.url || item.video_url || "", status: item.status })),
    config,
  };
}

function getSystemConfig(records: Row[], legacyRecords: Row[] = []) {
  const defaults = { redemptionEnabled: true, conversionEnabled: true, vdmfPerAdmf: 5, bankTransfer: { bankBin: "", bankName: "", accountNumber: "", accountName: "", qrUrl: "", transferPrefix: "DMF" } };
  const record = records.find((item) => item.id === "system-config" || item.id === "primary" || item.section === "system-config" || Boolean(item.qr_url));
  if (record) return {
    redemptionEnabled: record.redemption_enabled !== false && record.redemption_enabled !== "false",
    conversionEnabled: record.conversion_enabled !== false && record.conversion_enabled !== "false",
    vdmfPerAdmf: Math.max(1, Math.floor(number(record.vdmf_per_admf) || defaults.vdmfPerAdmf)),
    bankTransfer: {
      bankBin: String(record.bank_bin || ""),
      bankName: String(record.bank_name || ""),
      accountNumber: String(record.account_number || ""),
      accountName: String(record.account_name || ""),
      qrUrl: String(record.qr_url || ""),
      transferPrefix: String(record.transfer_prefix || "DMF"),
    },
  };
  const legacy = legacyRecords.find((item) => item.id === "system-config" || item.section === "system-config");
  if (!legacy) return defaults;
  try {
    const parsed = JSON.parse(String(legacy.body || "{}"));
    return {
      redemptionEnabled: parsed.redemptionEnabled !== false && parsed.redemptionEnabled !== "false",
      conversionEnabled: parsed.conversionEnabled !== false && parsed.conversionEnabled !== "false",
      vdmfPerAdmf: Math.max(1, Math.floor(number(parsed.vdmfPerAdmf) || defaults.vdmfPerAdmf)),
    };
  } catch {
    return defaults;
  }
}
