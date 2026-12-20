import { useEffect, useState } from "react";
import { api } from "./api";

export function TaskApprovalPanel() {
  const [claims, setClaims] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);
  const load = () => api.taskClaims().then(result => setClaims(result.claims)).catch(() => setClaims([]));
  useEffect(() => { load(); }, []);
  const review = async (id: string, approve: boolean) => { setBusy(true); try { if (approve) await api.approveTask(id); else await api.rejectTask(id); await load(); } finally { setBusy(false); } };
  return <section className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6"><h3 className="mb-5 font-bold">Yêu cầu nhiệm vụ chờ duyệt</h3><div className="space-y-3">{claims.map(claim => <div key={claim.id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-xs"><div className="flex-1"><b>{claim.email}</b><p className="mt-1 text-slate-500">{claim.taskId} · +{claim.reward} {claim.rewardUnit}</p></div><button disabled={busy} onClick={() => review(claim.id, true)} className="font-semibold text-emerald-600">Duyệt</button><button disabled={busy} onClick={() => review(claim.id, false)} className="font-semibold text-rose-600">Từ chối</button></div>)}{claims.length === 0 && <p className="text-xs text-slate-400">Không có yêu cầu chờ duyệt.</p>}</div></section>;
}
