export type ApiUser = { id: string; email: string | null; phone?: string | null; role: "MEMBER" | "ADMIN" };
export type ApiCampaign = { id: string; name: string; goalVnd: number; raisedVnd: number; totalSupplyDmf: number; soldDmf: number; unitPriceVnd: number; status: string; startDate: string; endDate: string };
export type ApiWallet = { userId: string; vndBalance: number; dmfBalance: number; admfBalance: number; vdmfBalance: number };
const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const csrf = document.cookie.split("; ").find((item) => item.startsWith("dmf_csrf="))?.split("=")[1];
  const response = await fetch(`${API_BASE}${path}`, { credentials: "include", cache: "no-store", headers: { "Content-Type": "application/json", ...(csrf ? { "X-CSRF-Token": decodeURIComponent(csrf) } : {}), ...(init?.headers || {}) }, ...init });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) { const error = new Error(body?.error?.message || body?.message || "API request failed") as Error & { code?: string; status?: number }; error.code = body?.error?.code; error.status = response.status; throw error; }
  return body as T;
}
export const api = {
  me: () => request<{ user: ApiUser }>("/api/auth/me"),
  login: (identifier: string, password: string) => request<{ user: ApiUser }>("/api/auth/login", { method: "POST", body: JSON.stringify({ email: identifier.includes("@") ? identifier : undefined, phone: identifier.includes("@") ? undefined : identifier, password }) }),
  register: (email: string, phone: string, password: string) => request<{ user: ApiUser }>("/api/auth/register", { method: "POST", body: JSON.stringify({ email: email || undefined, phone: phone || undefined, password }) }),
  logout: () => request<void>("/api/auth/logout", { method: "POST" }),
  campaign: () => request<{ campaign: ApiCampaign }>("/api/campaigns/current"),
  chooseCampaignOutcome: (campaignId: string, choice: "EXTEND" | "REFUND", extensionDays?: number) => request<{ ok: true; choice: string; refundVnd?: number }>(`/api/campaigns/${campaignId}/outcome`, { method: "POST", body: JSON.stringify({ choice, extensionDays }) }),
  extendCampaignAsAdmin: (campaignId: string, extensionDays: number) => request<{ ok: true }>(`/api/admin/campaigns/${campaignId}/extend`, { method: "POST", body: JSON.stringify({ extensionDays }) }),
  campaignRefunds: () => request<{ requests: any[] }>("/api/admin/campaign-refunds"),
  approveCampaignRefund: (id: string) => request<{ ok: true }>(`/api/admin/campaign-refunds/${id}/approve`, { method: "POST" }),
  rejectCampaignRefund: (id: string) => request<{ ok: true }>(`/api/admin/campaign-refunds/${id}/reject`, { method: "POST" }),
  wallet: () => request<{ wallet: ApiWallet | null }>("/api/wallet"),
  rewards: () => request<{ items: any[] }>("/api/rewards"),
  documents: () => request<{ items: any[] }>("/api/documents"),
  projects: () => request<{ items: any[] }>("/api/projects"),
  convertVdmf: (amountVdmf: number) => request<{ validVdmf: number; admfReceived: number; ratio: number }>("/api/wallet/convert-vdmf", { method: "POST", body: JSON.stringify({ amountVdmf }) }),
  content: () => request<{ state: any | null }>("/api/content"),
  publicContent: () => request<{ videoUrl: string; videoPublished: boolean }>("/api/public/content"),
  createDepositRequest: (amountVnd: number, referenceCode: string, receiptUrl?: string) => request<{ request: { id: string; status: string } }>("/api/wallet/deposit-requests", { method: "POST", body: JSON.stringify({ amountVnd, referenceCode, receiptUrl }) }),
  buyDmf: (campaignId: string, amountDmf: number) => request<{ transaction: { id: string; amountVnd: number; amountDmf: number; campaignId: string } }>("/api/wallet/buy-dmf", { method: "POST", body: JSON.stringify({ campaignId, amountDmf, idempotencyKey: crypto.randomUUID() }) }),
  adminState: () => request<{ state: unknown }>("/api/admin/state"),
  saveAdminState: (state: unknown, deletedIds: Array<{ table: string; id: string }> = []) => request<{ ok: true }>("/api/admin/state", { method: "PUT", body: JSON.stringify({ state, deletedIds }) }),
  depositRequests: () => request<{ requests: any[] }>("/api/admin/deposit-requests"),
  approveDeposit: (id: string) => request<{ ok: true }>(`/api/admin/deposit-requests/${id}/approve`, { method: "POST" }),
  rejectDeposit: (id: string) => request<{ ok: true }>(`/api/admin/deposit-requests/${id}/reject`, { method: "POST" }),
  claimCheckin: () => request<{ rewardVdmf: number; streak: number }>("/api/checkin/claim", { method: "POST" }),
  claimTask: (taskId: string) => request<{ status: string; reward: number; rewardUnit: string }>("/api/tasks/claim", { method: "POST", body: JSON.stringify({ taskId }) }),
  redeemReward: (rewardId: string) => request<{ redemption: { rewardId: string; costAdmf: number } }>("/api/rewards/redeem", { method: "POST", body: JSON.stringify({ rewardId, idempotencyKey: crypto.randomUUID() }) }),
  stake: (amountAdmf: number, lockDays: number) => request<{ position: any }>("/api/staking/positions", { method: "POST", body: JSON.stringify({ amountAdmf, lockDays }) }),
  stakingPositions: () => request<{ positions: any[] }>("/api/staking/positions"),
  referral: () => request<{ referralCode: string; events: any[] }>("/api/referral/me"),
  recordReferral: (referralCode: string) => request<{ event: any }>("/api/referral/record", { method: "POST", body: JSON.stringify({ referralCode }) }),
  taskClaims: () => request<{ claims: any[] }>("/api/admin/task-claims"),
  approveTask: (id: string) => request<{ ok: true }>(`/api/admin/task-claims/${id}/approve`, { method: "POST" }),
  rejectTask: (id: string) => request<{ ok: true }>(`/api/admin/task-claims/${id}/reject`, { method: "POST" }),
};
