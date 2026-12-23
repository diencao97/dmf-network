import { FormEvent, useEffect, useMemo, useState } from "react";
import { api } from "./api";

const QR_IMAGE = "/assets/dmf-bank-qr.jpg";

export function DepositPage() {
  const [amount, setAmount] = useState(500000);
  const [memberCode, setMemberCode] = useState("DMF-MEMBER");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const qrUrl = useMemo(() => `${QR_IMAGE}?v=1`, []);

  useEffect(() => {
    api.me().then(({ user }) => {
      setMemberCode(`DMF-${String(user.id).replace(/[^a-zA-Z0-9]/g, "").slice(-8).toUpperCase()}`);
    }).catch(() => {});
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!amount || amount < 10000) {
      setError("Số tiền nạp tối thiểu là 10.000 VNĐ.");
      return;
    }
    setBusy(true);
    try {
      await api.createDepositRequest(amount, memberCode);
      setMessage("Đã gửi yêu cầu nạp. Admin sẽ kiểm tra và cộng số dư thủ công.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Không thể gửi yêu cầu nạp tiền.");
    } finally {
      setBusy(false);
    }
  };

  return <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-900 sm:px-6">
    <div className="mx-auto max-w-xl">
      <div className="mb-5 flex items-center justify-between text-white">
        <div><p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-300">DMF NETWORK</p><h1 className="mt-1 text-2xl font-bold">Nạp tiền</h1></div>
        <button type="button" onClick={() => window.location.assign("/dashboard")} className="rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold hover:bg-white/10">← Dashboard</button>
      </div>
      <form onSubmit={submit} className="rounded-3xl bg-white p-5 shadow-2xl sm:p-7">
        <label className="block text-sm font-semibold text-slate-700">Số tiền nạp (VNĐ)
          <input type="number" min={10000} step={10000} value={amount || ""} onChange={(e) => setAmount(Number(e.target.value) || 0)} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-bold outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">{[250000, 500000, 1000000, 2000000].map((value) => <button key={value} type="button" onClick={() => setAmount(value)} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold hover:bg-emerald-50 hover:text-emerald-700">{value.toLocaleString("vi-VN")}đ</button>)}</div>
        <div className="mt-6 flex justify-center rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4"><img src={qrUrl} alt="Mã QR chuyển khoản DMF NETWORK" className="h-72 w-72 rounded-xl bg-white object-contain" /></div>
        <p className="mt-4 text-center text-xs text-slate-500">Quét mã QR, chuyển đúng số tiền đã nhập rồi bấm gửi yêu cầu.</p>
        <button disabled={busy} type="submit" className="mt-5 w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60">{busy ? "Đang gửi…" : "Tôi đã chuyển khoản — Gửi yêu cầu"}</button>
        {message && <p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
        {error && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
      </form>
    </div>
  </main>;
}

export default DepositPage;
