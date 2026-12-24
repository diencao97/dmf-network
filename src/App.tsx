import React, { useState, useMemo, useEffect } from "react";
import { api } from "./api";
import {
  LayoutDashboard,
  Wallet,
  ShoppingBag,
  CheckSquare,
  Bell,
  Layers,
  HeartHandshake,
  Calendar,
  TrendingUp,
  UserPlus,
  CalendarCheck,
  LogOut,
  Menu,
  X,
  Copy,
  Check,
  Share2,
  ExternalLink,
  Download,
  Eye,
  PlayCircle,
  BookOpen,
  HelpCircle,
  Sparkles,
  ShieldAlert,
  Clock,
  Award,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowRightLeft,
  ChevronRight,
  Search,
  Filter,
  CheckCircle2,
  CircleDashed,
  FileText,
  Info,
  Gift,
  Users,
  Coins,
  PieChart,
  Video,
  Flame,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

// ============================================================================
// 1. config/config.ts — CẤU HÌNH URL, VIDEO PHÂN TÍCH MẪU & CHIA SẺ
// ============================================================================
export interface EcosystemConfig {
  protocol601: string;
  dmfNetwork: string;
  academy601: string | null;
  tools601: string | null;
  referralBaseUrl: string;
  defaultAnalysisVideoUrl: string;
  socialShare: {
    facebookQuote: string;
    telegramText: string;
    zaloText: string;
  };
}

// ============================================================================
/*
// ADMIN DASHBOARD — cùng hệ visual với Member Dashboard
// ============================================================================
type AdminTab = "overview" | "campaign" | "members" | "store" | "orders" | "tasks" | "notifications" | "fund" | "settings";

const ADMIN_NAV: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
  { id: "overview", label: "Tổng quan", icon: LayoutDashboard },
  { id: "campaign", label: "Chiến dịch", icon: TrendingUp },
  { id: "members", label: "Thành viên", icon: Users, badge: "1,284" },
  { id: "store", label: "Cửa hàng", icon: ShoppingBag },
  { id: "orders", label: "Đơn đổi quà", icon: Gift, badge: "12" },
  { id: "tasks", label: "Nhiệm vụ", icon: CheckSquare },
  { id: "notifications", label: "Thông báo", icon: Bell },
  { id: "settings", label: "Cài đặt", icon: ShieldAlert },
];

const ADMIN_MEMBERS = [
  { initials: "NA", name: "Nguyễn An", date: "Hôm nay, 09:42", dmf: "500", status: "Đã xác minh", tone: "indigo" },
  { initials: "LK", name: "Lê Khánh", date: "Hôm nay, 08:15", dmf: "100", status: "Đã xác minh", tone: "orange" },
  { initials: "PM", name: "Phạm Minh", date: "Hôm qua, 22:04", dmf: "1,000", status: "Chờ xác minh", tone: "blue" },
  { initials: "TH", name: "Trần Hạ", date: "Hôm qua, 20:31", dmf: "250", status: "Đã xác minh", tone: "emerald" },
];

const ADMIN_ORDERS = [
  { initials: "TL", name: "Trần Linh", item: "Tài khoản AI Starter", cost: "800 aDMF", tone: "indigo" },
  { initials: "HP", name: "Hoàng Phúc", item: "Gói tín dụng 100K", cost: "1,200 aDMF", tone: "orange" },
  { initials: "MA", name: "Minh Anh", item: "Thẻ 601 Reward", cost: "2,000 aDMF", tone: "blue" },
];

function AdminStat({ label, value, note, icon: Icon, dark = false }: { label: string; value: string; note: string; icon: React.ComponentType<{ className?: string }>; dark?: boolean }) {
  return <div className={`rounded-2xl border p-5 relative overflow-hidden ${dark ? "bg-slate-900 border-slate-900 text-white" : "bg-white border-slate-200/80"}`}>
    <span className={`text-[10px] font-bold tracking-[.13em] ${dark ? "text-slate-400" : "text-slate-400"}`}>{label}</span>
    <strong className="block mt-4 text-2xl font-bold tracking-tight">{value}</strong>
    <span className={`block mt-2 text-[11px] ${note.startsWith("↗") ? "text-emerald-500" : dark ? "text-slate-400" : "text-slate-400"}`}>{note}</span>
    <Icon className={`absolute right-5 top-5 w-5 h-5 ${dark ? "text-indigo-400" : "text-indigo-500"}`} />
  </div>;
}

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeLabel = ADMIN_NAV.find((item) => item.id === activeTab)?.label || "Tổng quan";

  const selectTab = (tab: AdminTab) => { setActiveTab(tab); setMobileOpen(false); };

  return <div className="min-h-screen bg-slate-50 text-slate-900">
    <div className="flex min-h-screen">
      <aside className={`${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} fixed lg:static z-40 inset-y-0 left-0 w-[260px] bg-slate-950 text-white transition-transform duration-200 flex flex-col`}>
        <div className="h-20 px-6 flex items-center border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center font-black text-lg">D</div>
          <div className="ml-3 font-bold tracking-tight">DMF<span className="text-slate-500 font-medium"> ADMIN</span><p className="text-[9px] text-slate-500 tracking-[.18em] mt-0.5">CONTROL CENTER</p></div>
        </div>
        <div className="px-5 pt-8 pb-3 text-[10px] font-bold tracking-[.18em] text-slate-500">QUẢN TRỊ HỆ THỐNG</div>
        <nav className="px-3 space-y-1">
          {ADMIN_NAV.map(({ id, label, icon: Icon, badge }) => <button key={id} type="button" onClick={() => selectTab(id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition ${activeTab === id ? "bg-white/10 text-white shadow-inner" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}><Icon className="w-4 h-4" /><span className="flex-1">{label}</span>{badge && <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300">{badge}</span>}</button>)}
        </nav>
        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs font-bold">DN</div><div><p className="text-xs font-semibold">Đức Nguyễn</p><p className="text-[10px] text-slate-500">Founder / Admin</p></div></div><button type="button" className="mt-4 text-[11px] text-slate-400 hover:text-white">↪ Đăng xuất</button></div>
          <p className="text-[10px] text-slate-600 mt-5 px-1">DMF NETWORK v0.1 · Mock admin</p>
        </div>
      </aside>
      {mobileOpen && <button aria-label="Đóng menu" className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <main className="flex-1 min-w-0">
        <header className="h-20 bg-white border-b border-slate-200/80 flex items-center justify-between px-5 sm:px-8 lg:px-10 sticky top-0 z-20"><div className="flex items-center gap-3"><button type="button" className="lg:hidden p-2 rounded-xl hover:bg-slate-100" onClick={() => setMobileOpen(true)}><Menu className="w-5 h-5" /></button><div><p className="text-[10px] font-bold tracking-[.15em] text-slate-400 uppercase">Admin / {activeLabel}</p><h1 className="text-lg sm:text-xl font-bold tracking-tight mt-1">Trung tâm điều hành</h1></div></div><div className="flex items-center gap-2 sm:gap-4"><button type="button" className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100"><Search className="w-4 h-4" /></button><button type="button" className="relative p-2.5 rounded-xl text-slate-500 hover:bg-slate-100"><Bell className="w-4 h-4" /><span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-500" /></button><div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200"><div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">DN</div><span className="text-xs font-semibold">Đức Nguyễn</span></div></div></header>
        <div className="p-5 sm:p-8 lg:p-10 max-w-[1500px] mx-auto">
          {activeTab === "overview" && <AdminOverview />}
          {activeTab === "campaign" && <AdminCampaign />}
          {activeTab === "members" && <AdminMembers />}
          {activeTab === "store" && <AdminStore />}
          {activeTab === "orders" && <AdminOrders />}
          {activeTab === "tasks" && <AdminTasks />}
          {activeTab === "notifications" && <AdminNotifications />}
          {activeTab === "fund" && <AdminFund />}
          {activeTab === "settings" && <AdminSettings />}
        </div>
      </main>
    </div>
  </div>;
}

function AdminPageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8"><div><p className="text-[10px] font-bold tracking-[.15em] text-slate-400">{eyebrow}</p><h2 className="text-3xl font-bold tracking-tight mt-2">{title}</h2><p className="text-sm text-slate-500 mt-2">{description}</p></div>{action}</div>;
}

function AdminOverview() {
  return <div><AdminPageHeading eyebrow="ADMIN / OVERVIEW" title="Một ngày vận hành rõ ràng." description="Theo dõi chiến dịch, thành viên và quyền lợi trong một không gian." action={<button className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-indigo-600">＋ Tạo thông báo</button>} /><div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"><AdminStat label="TỔNG ĐÃ HUY ĐỘNG" value="45.000.000₫" note="↗ 12,8% so với tuần trước" icon={TrendingUp} dark /><AdminStat label="DMF ĐÃ BÁN" value="45.000" note="45% tổng nguồn cung" icon={Coins} /><AdminStat label="THÀNH VIÊN" value="1.284" note="↗ 86 trong 7 ngày" icon={Users} /><AdminStat label="ĐƠN ĐỔI QUÀ" value="128" note="12 đơn chờ xử lý" icon={Gift} /></div><div className="grid grid-cols-1 xl:grid-cols-[1.3fr_.7fr] gap-5 mt-5"><div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6"><div className="flex items-center justify-between"><div><h3 className="font-bold">Tiến độ huy động vốn</h3><p className="text-xs text-slate-400 mt-1">01/12 — 17/12/2026</p></div><span className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 text-[10px] font-bold">● ĐANG DIỄN RA</span></div><div className="flex items-end justify-between mt-7"><strong className="text-3xl font-bold tracking-tight">45.000.000₫</strong><span className="text-xs font-semibold text-emerald-500">↗ 12,8%</span></div><div className="h-2.5 bg-slate-100 rounded-full mt-4 overflow-hidden"><div className="h-full w-[45%] rounded-full bg-gradient-to-r from-indigo-500 to-violet-400" /></div><div className="flex justify-between text-[10px] text-slate-400 mt-3"><span>45.000 DMF đã bán</span><span>100.000 DMF</span></div><div className="h-56 mt-5 flex items-end gap-2 sm:gap-3"><div className="h-[25%] flex-1 bg-indigo-50 rounded-t-lg" /><div className="h-[34%] flex-1 bg-indigo-100 rounded-t-lg" /><div className="h-[44%] flex-1 bg-indigo-200 rounded-t-lg" /><div className="h-[52%] flex-1 bg-indigo-300 rounded-t-lg" /><div className="h-[61%] flex-1 bg-indigo-400 rounded-t-lg" /><div className="h-[73%] flex-1 bg-indigo-500 rounded-t-lg" /><div className="h-[88%] flex-1 bg-indigo-600 rounded-t-lg" /></div><div className="flex justify-between text-[10px] text-slate-400 mt-2"><span>11/12</span><span>13/12</span><span>15/12</span><span>17/12</span></div></div><div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6"><div className="flex justify-between items-center mb-4"><h3 className="font-bold">Đơn đổi quà mới</h3><button className="text-[11px] text-indigo-600 font-semibold">Xem tất cả ↗</button></div>{ADMIN_ORDERS.map((order) => <div key={order.name} className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0"><div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${order.tone === "orange" ? "bg-orange-100 text-orange-600" : order.tone === "blue" ? "bg-sky-100 text-sky-600" : "bg-indigo-100 text-indigo-600"}`}>{order.initials}</div><div className="min-w-0 flex-1"><p className="text-xs font-semibold truncate">{order.name}</p><p className="text-[10px] text-slate-400 truncate mt-1">{order.item}</p></div><span className="text-[10px] font-semibold text-indigo-600 whitespace-nowrap">{order.cost}</span></div>)}<button className="w-full mt-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Xử lý 12 đơn chờ</button></div></div><div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 mt-5"><div className="flex items-center justify-between mb-3"><h3 className="font-bold">Thành viên mới</h3><button className="text-[11px] text-indigo-600 font-semibold">Quản lý thành viên ↗</button></div><div className="overflow-x-auto"><table className="w-full text-left min-w-[620px]"><thead><tr className="text-[10px] tracking-wider text-slate-400"><th className="py-3">THÀNH VIÊN</th><th>NGÀY THAM GIA</th><th>DMF</th><th>TRẠNG THÁI</th></tr></thead><tbody>{ADMIN_MEMBERS.slice(0, 3).map((member) => <tr key={member.name} className="border-t border-slate-100 text-xs"><td className="py-3"><span className="inline-flex w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 items-center justify-center text-[9px] font-bold mr-2">{member.initials}</span>{member.name}</td><td className="text-slate-500">{member.date}</td><td className="font-semibold">{member.dmf}</td><td><span className={`px-2 py-1 rounded-md text-[9px] font-semibold ${member.status === "Đã xác minh" ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"}`}>{member.status}</span></td></tr>)}</tbody></table></div></div></div>;
}

function AdminCampaign() { return <div><AdminPageHeading eyebrow="ADMIN / CAMPAIGN" title="Chiến dịch DMF NETWORK" description="Quản lý tiến độ, nguồn cung và các mốc công bố." action={<button className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">Chỉnh sửa chiến dịch</button>} /><div className="grid grid-cols-1 md:grid-cols-3 gap-4"><AdminStat label="MỤC TIÊU" value="120.000.000₫" note="Mục tiêu hiện tại" icon={TargetIcon} /><AdminStat label="ĐÃ HUY ĐỘNG" value="45.000.000₫" note="37,5% hoàn thành" icon={TrendingUp} dark /><AdminStat label="CÒN LẠI" value="75.000 DMF" note="Nguồn cung khả dụng" icon={Coins} /></div><div className="bg-white border border-slate-200/80 rounded-2xl p-6 mt-5"><h3 className="font-bold">Thông tin công khai</h3><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">{[["Bắt đầu","01/01/2027"],["Kết thúc","01/01/2028"],["Giá 1 DMF","1.000 VNĐ"],["Giới hạn/người","2.000 DMF"]].map(([label,value]) => <div key={label} className="p-4 rounded-xl bg-slate-50"><span className="text-[10px] text-slate-400">{label}</span><strong className="block mt-2 text-sm">{value}</strong></div>)}</div></div></div>; }
function TargetIcon({ className }: { className?: string }) { return <span className={className}>◎</span>; }
function AdminMembers() { return <div><AdminPageHeading eyebrow="ADMIN / MEMBERS" title="Thành viên" description="Theo dõi hồ sơ, số dư và trạng thái xác minh." action={<button className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold">＋ Xuất báo cáo</button>} /><div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5"><AdminStat label="TỔNG THÀNH VIÊN" value="1.284" note="↗ 86 trong 7 ngày" icon={Users} /><AdminStat label="ĐÃ XÁC MINH" value="1.192" note="92 người chờ xử lý" icon={CheckCircle2} /><AdminStat label="THÀNH VIÊN PRO" value="184" note="14,3% tổng thành viên" icon={Award} /></div><div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6"><div className="flex gap-3 mb-5"><div className="flex-1 relative"><Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" /><input className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border-0 text-xs outline-none focus:ring-2 focus:ring-indigo-100" placeholder="Tìm theo tên, email hoặc số điện thoại" /></div><button className="px-3 rounded-xl bg-slate-50 text-slate-500"><Filter className="w-4 h-4" /></button></div><div className="overflow-x-auto"><table className="w-full text-left min-w-[700px]"><thead><tr className="text-[10px] tracking-wider text-slate-400"><th className="py-3">THÀNH VIÊN</th><th>NGÀY THAM GIA</th><th>DMF</th><th>aDMF</th><th>TRẠNG THÁI</th></tr></thead><tbody>{ADMIN_MEMBERS.map((member) => <tr key={member.name} className="border-t border-slate-100 text-xs"><td className="py-3 font-semibold"><span className="inline-flex w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 items-center justify-center text-[9px] font-bold mr-2">{member.initials}</span>{member.name}</td><td className="text-slate-500">{member.date}</td><td>{member.dmf}</td><td>{member.dmf === "1,000" ? "2.450" : "1.000"}</td><td><span className="px-2 py-1 rounded-md bg-emerald-50 text-emerald-600 text-[9px] font-semibold">{member.status}</span></td></tr>)}</tbody></table></div></div></div>; }
function AdminStore() { return <div><AdminPageHeading eyebrow="ADMIN / STORE" title="Cửa hàng quyền lợi" description="Quản lý sản phẩm, giá đổi và tồn kho." action={<button className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">＋ Thêm quyền lợi</button>} /><div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5"><AdminStat label="QUYỀN LỢI ĐANG BÁN" value="08" note="2 sản phẩm sắp hết" icon={ShoppingBag} /><AdminStat label="LƯỢT ĐỔI THÁNG NÀY" value="128" note="↗ 18,4% so với tháng trước" icon={ArrowUpRight} /><AdminStat label="aDMF ĐÃ TIÊU" value="86.450" note="Từ 01/12/2026" icon={Coins} /></div><div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">{["Tài khoản AI Starter","Gói tín dụng 100K","Thẻ 601 Reward","1 giờ tư vấn MMO"].map((item, index) => <div key={item} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden"><div className={`h-28 flex items-center justify-center text-white font-black text-xl ${index===0?"bg-gradient-to-br from-indigo-600 to-violet-400":index===1?"bg-gradient-to-br from-orange-500 to-amber-300":index===2?"bg-gradient-to-br from-sky-600 to-cyan-300":"bg-gradient-to-br from-emerald-600 to-teal-300"}`}>{index===0?"AI ∞":index===1?"CREDIT +":index===2?"601 R":"MMO 01"}</div><div className="p-4"><span className="text-[9px] tracking-wider text-slate-400">{index===0?"CÔNG CỤ":index===1?"TÍN DỤNG":index===2?"REWARD":"TƯ VẤN"}</span><h3 className="font-bold text-sm mt-2">{item}</h3><div className="flex justify-between mt-4 text-[10px]"><span className="text-indigo-600 font-semibold">{[800,1200,2000,600][index].toLocaleString("vi-VN")} aDMF</span><span className="text-slate-400">Còn {[120,80,50,20][index]}</span></div></div></div>)}</div></div>; }
function AdminOrders() { return <div><AdminPageHeading eyebrow="ADMIN / REDEMPTION ORDERS" title="Đơn đổi quà" description="Xác nhận, xử lý và theo dõi lịch sử đổi quyền lợi." action={<button className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold">Lọc trạng thái⌄</button>} /><div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6"><div className="space-y-1">{ADMIN_ORDERS.concat([{ initials: "NA", name: "Nguyễn An", item: "Voucher công cụ MMO", cost: "350 aDMF", tone: "emerald" }]).map((order) => <div key={order.name+order.item} className="flex flex-wrap sm:flex-nowrap items-center gap-3 py-4 border-b border-slate-100 last:border-0"><div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">{order.initials}</div><div className="flex-1"><p className="text-xs font-semibold">{order.name}</p><p className="text-[10px] text-slate-400 mt-1">{order.item} · Hôm nay, 09:42</p></div><span className="text-xs font-semibold text-indigo-600">{order.cost}</span><span className="px-2 py-1 rounded-md bg-orange-50 text-orange-600 text-[9px] font-semibold">Chờ xử lý</span><button className="px-3 py-2 rounded-lg bg-slate-900 text-white text-[10px] font-semibold">Xem</button></div>)}</div></div></div>; }
function AdminTasks() { return <div><AdminPageHeading eyebrow="ADMIN / TASKS" title="Nhiệm vụ thành viên" description="Tạo nhiệm vụ, đặt thưởng và duyệt kết quả." action={<button className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">＋ Tạo nhiệm vụ</button>} /><div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 space-y-1">{["Hoàn thiện hồ sơ","Xác minh email","Mời một người bạn","Đọc tài liệu 601 Protocol","Xem video giới thiệu"].map((task,index)=><div key={task} className="flex items-center gap-3 py-4 border-b border-slate-100 last:border-0"><div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><CheckSquare className="w-4 h-4" /></div><div className="flex-1"><p className="text-xs font-semibold">{task}</p><p className="text-[10px] text-slate-400 mt-1">{[100,100,200,150,100][index]} aDMF · {index<2?"Đang hoạt động":"Đang chờ duyệt"}</p></div><button className="text-[10px] font-semibold text-indigo-600">Chỉnh sửa ↗</button></div>)}</div></div>; }
function AdminNotifications() { return <div><AdminPageHeading eyebrow="ADMIN / NOTIFICATIONS" title="Thông báo hệ thống" description="Gửi cập nhật đến toàn bộ hoặc từng nhóm thành viên." action={<button className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold">＋ Tạo thông báo</button>} /><div className="grid grid-cols-1 xl:grid-cols-[1.1fr_.9fr] gap-5"><div className="bg-white border border-slate-200/80 rounded-2xl p-6"><h3 className="font-bold">Thông báo gần đây</h3>{["Bảo trì cửa hàng","Cập nhật quyền lợi mới","Chiến dịch đạt 45%","Báo cáo quỹ tháng 11"].map((item,index)=><div key={item} className="flex gap-3 py-4 border-b border-slate-100 last:border-0"><div className={`w-8 h-8 rounded-xl flex items-center justify-center ${index%2?"bg-orange-50 text-orange-500":"bg-indigo-50 text-indigo-500"}`}><Bell className="w-4 h-4" /></div><div className="flex-1"><p className="text-xs font-semibold">{item}</p><p className="text-[10px] text-slate-400 mt-1">Đã gửi · 17/12/2026</p></div><button className="text-[10px] text-slate-400">⋯</button></div>)}</div><div className="bg-slate-900 rounded-2xl p-6 text-white"><p className="text-[10px] tracking-[.14em] text-slate-400">QUICK COMPOSE</p><h3 className="text-lg font-bold mt-2">Gửi thông báo mới</h3><input className="w-full mt-6 bg-white/10 border border-white/10 rounded-xl px-3 py-3 text-xs outline-none" placeholder="Tiêu đề thông báo" /><textarea className="w-full mt-3 h-28 bg-white/10 border border-white/10 rounded-xl px-3 py-3 text-xs outline-none resize-none" placeholder="Nội dung thông báo" /><button className="w-full mt-3 py-3 rounded-xl bg-indigo-500 text-xs font-semibold hover:bg-indigo-400">Gửi thông báo</button></div></div></div>; }
function AdminFund() { return <div><AdminPageHeading eyebrow="ADMIN / COMMUNITY FUND" title="Quỹ cộng đồng" description="Theo dõi nguồn quỹ trích lập và các khoản hỗ trợ." action={<button className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold">＋ Thêm báo cáo</button>} /><div className="grid grid-cols-1 sm:grid-cols-3 gap-4"><AdminStat label="SỐ DƯ HIỆN TẠI" value="18.500.000₫" note="Trích lập tháng 12/2026" icon={HeartHandshake} dark /><AdminStat label="ĐÃ HỖ TRỢ" value="7.250.000₫" note="Từ khi bắt đầu chương trình" icon={ArrowDownLeft} /><AdminStat label="THÀNH VIÊN ĐƯỢC HỖ TRỢ" value="38" note="↗ 8 trong tháng này" icon={Users} /></div><div className="bg-white border border-slate-200/80 rounded-2xl p-6 mt-5"><h3 className="font-bold">Báo cáo tài chính</h3><div className="mt-4 space-y-1">{["Tháng 11/2026","Tháng 10/2026","Tháng 09/2026"].map((month)=><div key={month} className="flex items-center gap-3 py-4 border-b border-slate-100 last:border-0"><div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center"><FileText className="w-4 h-4" /></div><div className="flex-1"><p className="text-xs font-semibold">Báo cáo quỹ — {month}</p><p className="text-[10px] text-slate-400 mt-1">Thu nhập trích lập · Chi hỗ trợ · Số dư cuối kỳ</p></div><button className="text-[10px] font-semibold text-indigo-600">Tải PDF ↓</button></div>)}</div></div></div>; }
function AdminSettings() { return <div><AdminPageHeading eyebrow="ADMIN / SETTINGS" title="Cài đặt hệ thống" description="Quản lý thông tin vận hành và quyền truy cập admin." /><div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div className="bg-white border border-slate-200/80 rounded-2xl p-6"><h3 className="font-bold">Thông tin chiến dịch</h3><div className="space-y-4 mt-5">{["Tên chiến dịch","Email hỗ trợ","Website 601 Protocol"].map((label,index)=><label key={label} className="block"><span className="text-[10px] text-slate-400">{label}</span><input className="w-full mt-2 px-3 py-2.5 rounded-xl bg-slate-50 border-0 text-xs outline-none focus:ring-2 focus:ring-indigo-100" defaultValue={["DMF NETWORK / CAMPAIGN 01","support@dmf.network","https://601protocol.com"][index]} /></label>)}<button className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold">Lưu thay đổi</button></div></div><div className="bg-white border border-slate-200/80 rounded-2xl p-6"><h3 className="font-bold">Quyền và bảo mật</h3><div className="space-y-4 mt-5">{["Xác thực hai lớp","Thông báo đăng nhập mới","Kiểm duyệt giao dịch lớn"].map((item,index)=><div key={item} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"><div><p className="text-xs font-semibold">{item}</p><p className="text-[10px] text-slate-400 mt-1">Bảo vệ hoạt động quản trị</p></div><div className={`w-10 h-6 rounded-full p-1 ${index<2?"bg-indigo-500":"bg-slate-200"}`}><div className={`w-4 h-4 rounded-full bg-white transition ${index<2?"translate-x-4":""}`} /></div></div>)}</div></div></div>; }

*/
export const CONFIG: EcosystemConfig = {
  protocol601: "https://601protocol.com",
  dmfNetwork: "https://dmf.network",
  academy601: null,
  tools601: null,
  referralBaseUrl: "https://dmf.network/r/duc-nguyen",
  defaultAnalysisVideoUrl: "https://www.youtube.com/watch?v=T05rhn1HhlE",
  socialShare: {
    facebookQuote:
      "Tham gia cộng đồng thành viên DMF NETWORK cùng Đức Nguyễn để tích lũy điểm thưởng, nhiệm vụ và đổi quyền lợi!",
    telegramText:
      "Khám phá DMF NETWORK — nền tảng thành viên & hệ sinh thái 601 Protocol: ",
    zaloText: "Mời bạn tham gia DMF NETWORK cùng Đức Nguyễn: ",
  },
};

export function extractYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    let videoId = "";
    if (host === "youtu.be") {
      videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
    } else if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com"
    ) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") || "";
      } else if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] || "";
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0] || "";
      }
    }

    const cleanId = videoId.replace(/[^a-zA-Z0-9_-]/g, "");
    if (!cleanId) return null;
    return `https://www.youtube.com/embed/${cleanId}?rel=0`;
  } catch {
    return null;
  }
}

// ============================================================================
// 2. lib/formatters.ts — ĐỊNH DẠNG VNĐ, DMF, aDMF, vDMF, SỐ & PHẦN TRĂM
// ============================================================================
export function formatVND(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${Math.round(safe).toLocaleString("vi-VN")} VNĐ`;
}

export function formatDMF(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${Math.round(safe).toLocaleString("vi-VN")} DMF`;
}

export function formatADMF(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${Math.round(safe).toLocaleString("vi-VN")} aDMF`;
}

export function formatVDMF(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${Math.round(safe).toLocaleString("vi-VN")} vDMF`;
}

export function formatNumber(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return Math.round(safe).toLocaleString("vi-VN");
}

export function formatPercent(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe}%`;
}

// ============================================================================
// 3. lib/staking.ts — TÍNH TOÁN MÔ PHỎNG STAKING aDMF & QUY ĐỔI vDMF -> aDMF
// ============================================================================
export type StakingDurationDays = 7 | 30 | 90;

export interface StakingCalculationResult {
  amount: number;
  days: StakingDurationDays;
  dailyRate: number;
  estimatedProfit: number;
  estimatedBalance: number;
  disclaimer: string;
}

export const STAKING_DISCLAIMER =
  "Đây chỉ là giao diện mô phỏng. Tỷ lệ 0,2%/ngày chưa phải cam kết lợi nhuận hoặc sản phẩm tài chính thực tế. Chưa có logic sinh lời thật, blockchain hay giao dịch thật.";

export function calculateSimulatedStaking(
  amount: number = 2000,
  days: StakingDurationDays = 30,
  dailyRate: number = 0.002
): StakingCalculationResult {
  const validAmount =
    Number.isFinite(amount) && amount > 0 ? Math.floor(amount) : 0;
  const estimatedBalance = Math.floor(
    validAmount * Math.pow(1 + dailyRate, days)
  );
  const estimatedProfit = Math.max(0, estimatedBalance - validAmount);

  return {
    amount: validAmount,
    days,
    dailyRate,
    estimatedProfit,
    estimatedBalance,
    disclaimer: STAKING_DISCLAIMER,
  };
}

export const VDMF_PER_ADMF = 5;

export function calculateVDMFToADMF(vdmfAmount: number, ratio = VDMF_PER_ADMF): {
  validVDMF: number;
  admfReceived: number;
  remainderVDMF: number;
} {
  const clean =
    Number.isFinite(vdmfAmount) && vdmfAmount > 0 ? Math.floor(vdmfAmount) : 0;
  const configuredRatio = Math.max(1, Math.floor(ratio));
  const admfReceived = Math.floor(clean / configuredRatio);
  const validVDMF = admfReceived * configuredRatio;
  const remainderVDMF = clean - validVDMF;
  return { validVDMF, admfReceived, remainderVDMF };
}

// ============================================================================
// 4. data/mockData.ts — DỮ LIỆU MẪU DMF NETWORK (CHIẾN DỊCH 120.000.000 VNĐ)
// ============================================================================
export type TabId =
  | "overview"
  | "wallet"
  | "store"
  | "tasks"
  | "checkin"
  | "notifications"
  | "protocol"
  | "documents"
  | "events"
  | "staking"
  | "referral";

export interface NavItem {
  id: TabId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "overview", label: "Tổng quan" },
  { id: "wallet", label: "Ví của tôi" },
  { id: "store", label: "Cửa hàng" },
  { id: "tasks", label: "Nhiệm vụ" },
  { id: "checkin", label: "Check-in" },
  { id: "notifications", label: "Thông báo" },
  { id: "protocol", label: "Kho Dự Án" },
  { id: "documents", label: "Tài liệu" },
  { id: "events", label: "Sự kiện" },
  { id: "staking", label: "Staking" },
  { id: "referral", label: "Mời bạn" },
];

export interface UserProfile {
  fullName: string;
  greetingName: string;
  tier: string;
  avatarInitials: string;
  vndBalance: number;
  dmfBalance: number;
  admfBalance: number;
  vdmfBalance: number;
  referralLinkDisplay: string;
  invitedCount: number;
  activatedCount: number;
  referralIncomeVDMF: number;
  pendingReconciliationVDMF: number;
  leaderboardRank: number;
  leaderboardInvitedCount: number;
}

export interface CampaignData {
  id?: string;
  name: string;
  goalVND: number;
  raisedVND: number;
  totalSupplyDMF: number;
  soldDMF: number;
  remainingDMF: number;
  progressPercent: number;
  period: string;
  endDate: string;
  status: string;
  unitPriceVND: number;
}

export interface BudgetAllocationItem {
  id: string;
  category: string;
  percentage: number;
  amountVND: number;
  note: string;
  colorClass: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  time: string;
  type: "reward" | "purchase" | "redeem" | "info";
}

export interface WeeklyTaskItem {
  id: string;
  title: string;
  status: "completed" | "incomplete";
  statusLabel: string;
  rewardVDMF: number;
}

export interface WalletTransaction {
  id: string;
  title: string;
  amountText: string;
  date: string;
  category: "deposit" | "buy_dmf" | "task" | "redeem" | "convert" | "checkin";
}

export type StoreCategory =
  | "Tất cả"
  | "Voucher"
  | "Tư vấn MMO"
  | "Túi mù"
  | "Tín dụng"
  | "Khóa học"
  | "Ebook"
  | "Tài khoản AI"
  | "Thẻ quyền lợi";

export interface StoreRewardItem {
  id: string;
  name: string;
  category: Exclude<StoreCategory, "Tất cả">;
  costADMF: number;
  remaining: number;
  shortDesc: string;
  fullDesc: string;
  usageGuide: string;
  conditions: string;
  validity: string;
  exchangePolicy: string;
  accentFrom: string;
  accentTo: string;
  badgeText: string;
}

export type TaskFilterType =
  | "all"
  | "incomplete"
  | "in_progress_pending"
  | "completed";

export interface FullTaskItem {
  id: string;
  title: string;
  rewardVDMF: number;
  status: "completed" | "in_progress" | "incomplete" | "pending_review";
  statusLabel: string;
  description: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  tag: string;
}

export interface ProtocolProject {
  id: string;
  name: string;
  url: string | null;
  statusLabel: string;
  statusVariant: "active" | "ongoing" | "coming_soon";
  description: string;
  codeBadge: string;
  image?: string | null;
}

export interface FundMonthlyChartPoint {
  month: string;
  inflow: number;
  outflow: number;
}

export interface FundActivityLog {
  id: string;
  date: string;
  description: string;
  amountText: string;
  type: "inflow" | "support";
}

export interface FundFinancialReport {
  id: string;
  title: string;
  period: string;
  inflowText: string;
  supportText: string;
  membersSupported: number;
  summary: string;
  fileName: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  invitedCount: number;
  estimatedReward: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface ReferralFriend {
  id: string;
  name: string;
  status: "activated" | "pending";
  statusLabel: string;
  rewardText?: string;
  joinedAt: string;
}

export interface ActiveStakePosition {
  id: string;
  amount: number;
  days: StakingDurationDays;
  dailyRateText: string;
  estimatedProfit: number;
  estimatedBalance: number;
  createdAt: string;
}

export interface StakingHistoryEntry {
  id: string;
  action: string;
  amountText: string;
  durationText: string;
  date: string;
  note: string;
}

export const INITIAL_USER: UserProfile = {
  fullName: "Thành viên mới",
  greetingName: "bạn",
  tier: "Thành viên",
  avatarInitials: "TV",
  vndBalance: 0,
  dmfBalance: 0,
  admfBalance: 0,
  vdmfBalance: 0,
  referralLinkDisplay: CONFIG.referralBaseUrl,
  invitedCount: 0,
  activatedCount: 0,
  referralIncomeVDMF: 0,
  pendingReconciliationVDMF: 0,
  leaderboardRank: 0,
  leaderboardInvitedCount: 0,
};

export const CAMPAIGN_DATA: CampaignData = {
  name: "DMF NETWORK",
  goalVND: 120000000,
  raisedVND: 0,
  totalSupplyDMF: 120000,
  soldDMF: 0,
  remainingDMF: 120000,
  progressPercent: 0,
  period: "01/01/2027 đến 01/01/2028",
  endDate: "01/01/2028",
  status: "Đang diễn ra",
  unitPriceVND: 1000,
};

export const BUDGET_ALLOCATION_ITEMS: BudgetAllocationItem[] = [
  {
    id: "bud-1",
    category: "Phát triển hệ sinh thái & 601 Protocol",
    percentage: 35,
    amountVND: 42000000,
    note: "Hạ tầng kỹ thuật, nền tảng thành viên, 601 Academy & 601 Tools",
    colorClass: "bg-emerald-600",
  },
  {
    id: "bud-2",
    category: "Quỹ cộng đồng & Đổi quyền lợi thành viên",
    percentage: 25,
    amountVND: 30000000,
    note: "Hỗ trợ đổi quyền lợi, voucher, khóa học, tín dụng & minh bạch báo cáo",
    colorClass: "bg-indigo-600",
  },
  {
    id: "bud-3",
    category: "Sự kiện, Nhiệm vụ & Tăng trưởng cộng đồng",
    percentage: 20,
    amountVND: 24000000,
    note: "Giải thưởng đua top, sự kiện 601 Protocol, thưởng nhiệm vụ & check-in",
    colorClass: "bg-amber-500",
  },
  {
    id: "bud-4",
    category: "Vận hành, Hỗ trợ & Dự phòng rủi ro",
    percentage: 20,
    amountVND: 24000000,
    note: "Duy trì vận hành ổn định, hỗ trợ thành viên và quỹ đệm dự phòng",
    colorClass: "bg-slate-700",
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: "act-1",
    title: "Nhận +100 vDMF từ nhiệm vụ hoàn thiện hồ sơ",
    time: "Hôm nay, 14:20",
    type: "reward",
  },
  {
    id: "act-2",
    title: "Mua 500 DMF với giá 500.000 VNĐ",
    time: "Hôm qua, 19:05",
    type: "purchase",
  },
  {
    id: "act-3",
    title: "Đổi Voucher Canva Pro với giá 250 aDMF",
    time: "14/12/2026",
    type: "redeem",
  },
  {
    id: "act-4",
    title: "Cập nhật chiến dịch 120.000.000 VNĐ & bảng phân bổ ngân sách",
    time: "12/12/2026",
    type: "info",
  },
];

export const WEEKLY_TASKS: WeeklyTaskItem[] = [
  {
    id: "wk-1",
    title: "Hoàn thiện hồ sơ",
    status: "completed",
    statusLabel: "hoàn thành",
    rewardVDMF: 100,
  },
  {
    id: "wk-2",
    title: "Khám phá cửa hàng",
    status: "completed",
    statusLabel: "hoàn thành",
    rewardVDMF: 50,
  },
  {
    id: "wk-3",
    title: "Mời một người bạn",
    status: "incomplete",
    statusLabel: "chưa hoàn thành",
    rewardVDMF: 200,
  },
  {
    id: "wk-4",
    title: "Xem video giới thiệu",
    status: "incomplete",
    statusLabel: "chưa hoàn thành",
    rewardVDMF: 100,
  },
];

export const INITIAL_WALLET_TRANSACTIONS: WalletTransaction[] = [
  {
    id: "tx-1",
    title: "Nạp tiền",
    amountText: "+1.500.000 VNĐ",
    date: "15/12/2026 • 09:30",
    category: "deposit",
  },
  {
    id: "tx-2",
    title: "Mua 500 DMF",
    amountText: "-500.000 VNĐ",
    date: "16/12/2026 • 19:05",
    category: "buy_dmf",
  },
  {
    id: "tx-3",
    title: "Nhận nhiệm vụ",
    amountText: "+100 aDMF",
    date: "17/12/2026 • 14:20",
    category: "task",
  },
  {
    id: "tx-4",
    title: "Đổi Tài khoản AI Starter",
    amountText: "-800 aDMF",
    date: "10/12/2026 • 16:45",
    category: "redeem",
  },
];

export const STORE_CATEGORIES: StoreCategory[] = [
  "Tất cả",
  "Voucher",
  "Tư vấn MMO",
  "Túi mù",
  "Tín dụng",
  "Khóa học",
  "Ebook",
  "Tài khoản AI",
  "Thẻ quyền lợi",
];

export const STORE_ITEMS: StoreRewardItem[] = [
  {
    id: "item-ai-starter",
    name: "Tài khoản AI Starter",
    category: "Tài khoản AI",
    costADMF: 800,
    remaining: 120,
    shortDesc:
      "Gói hỗ trợ công cụ AI cơ bản phục vụ nghiên cứu, viết nội dung và tối ưu quy trình.",
    fullDesc:
      "Quyền truy cập gói Tài khoản AI Starter dành cho thành viên DMF NETWORK với bộ công cụ trợ lý năng suất, tóm tắt tài liệu và gợi ý ý tưởng nội dung.",
    usageGuide:
      "Sau khi xác nhận đổi, mã kích hoạt và hướng dẫn đăng nhập sẽ hiển thị trong mục Quyền lợi của tôi hoặc gửi tới email thành viên.",
    conditions:
      "Áp dụng cho tài khoản thành viên đã xác thực thông tin cơ bản. Mỗi thành viên đổi tối đa 02 gói/tháng.",
    validity: "30 ngày kể từ ngày kích hoạt.",
    exchangePolicy:
      "Điểm aDMF đã quy đổi không hoàn lại sau khi mã quyền lợi đã được cấp phát thành công.",
    accentFrom: "from-indigo-600",
    accentTo: "to-blue-500",
    badgeText: "AI TOOLKIT",
  },
  {
    id: "item-credit-100k",
    name: "Gói tín dụng 100K",
    category: "Tín dụng",
    costADMF: 1200,
    remaining: 80,
    shortDesc:
      "Gói tín dụng hỗ trợ trị giá 100.000 VNĐ áp dụng cho các dịch vụ thành viên liên kết.",
    fullDesc:
      "Gói tín dụng 100K được tài trợ một phần từ Quỹ cộng đồng giúp thành viên giảm chi phí khi sử dụng dịch vụ đối tác trong mạng lưới.",
    usageGuide:
      "Nhập mã tín dụng tại bước thanh toán dịch vụ đối tác hỗ trợ hoặc quy đổi theo hướng dẫn chi tiết của ban quản trị.",
    conditions:
      "Không quy đổi thành tiền mặt; chỉ sử dụng trong phạm vi chương trình thành viên.",
    validity: "60 ngày kể từ ngày đổi.",
    exchangePolicy:
      "Vui lòng kiểm tra kỹ điều kiện áp dụng trước khi xác nhận đổi điểm aDMF.",
    accentFrom: "from-emerald-600",
    accentTo: "to-teal-500",
    badgeText: "CREDIT 100K",
  },
  {
    id: "item-601-reward-card",
    name: "Thẻ 601 Reward",
    category: "Thẻ quyền lợi",
    costADMF: 2000,
    remaining: 50,
    shortDesc:
      "Thẻ quyền lợi đặc biệt thuộc hệ sinh thái 601 Protocol với nhiều ưu đãi ưu tiên.",
    fullDesc:
      "Thẻ 601 Reward mang lại quyền ưu tiên tham gia các chương trình thử nghiệm, workshop cộng đồng và ưu đãi đặc quyền từ 601 Protocol.",
    usageGuide:
      "Kích hoạt thẻ trên trang cá nhân và xuất trình mã thành viên khi tham gia sự kiện hoặc đối soát quyền lợi.",
    conditions: "Số lượng giới hạn 50 thẻ trong đợt phát hành hiện tại.",
    validity: "90 ngày kể từ ngày kích hoạt.",
    exchangePolicy:
      "Không chuyển nhượng cho tài khoản khác sau khi đã liên kết định danh thành viên.",
    accentFrom: "from-violet-600",
    accentTo: "to-purple-500",
    badgeText: "601 PASS",
  },
  {
    id: "item-mmo-consulting",
    name: "1 giờ tư vấn MMO",
    category: "Tư vấn MMO",
    costADMF: 600,
    remaining: 20,
    shortDesc:
      "Buổi trao đổi 1-1 kéo dài 60 phút về xây dựng hệ thống, quy trình và quản trị rủi ro.",
    fullDesc:
      "Phiên tư vấn trực tuyến 60 phút cùng mentor cộng đồng giúp rà soát lộ trình triển khai, cách tổ chức vận hành và tối ưu hiệu suất làm việc.",
    usageGuide:
      "Đặt lịch hẹn qua kênh hỗ trợ thành viên sau khi đổi thành công và chuẩn bị trước danh sách câu hỏi trọng tâm.",
    conditions:
      "Cần đặt lịch trước ít nhất 48 giờ; hỗ trợ đổi lịch 01 lần trước giờ hẹn 24 tiếng.",
    validity: "45 ngày kể từ ngày đổi quyền lợi.",
    exchangePolicy:
      "Nếu vắng mặt không báo trước quá 15 phút, buổi tư vấn được tính là đã sử dụng.",
    accentFrom: "from-amber-600",
    accentTo: "to-orange-500",
    badgeText: "1-ON-1 MENTOR",
  },
  {
    id: "item-mmo-voucher",
    name: "Voucher công cụ MMO",
    category: "Voucher",
    costADMF: 350,
    remaining: 100,
    shortDesc:
      "Phiếu ưu đãi giảm giá dành cho các công cụ hỗ trợ nghiên cứu, quản lý và tự động hóa.",
    fullDesc:
      "Voucher công cụ MMO giúp thành viên tiết kiệm chi phí gia hạn hoặc đăng ký mới các tiện ích phần mềm trong danh sách đối tác.",
    usageGuide:
      "Sao chép mã voucher hiển thị sau khi đổi và dán vào ô mã ưu đãi của nhà cung cấp tương ứng.",
    conditions:
      "Mỗi đơn hàng áp dụng 01 voucher; không cộng dồn với khuyến mãi đặc biệt khác.",
    validity: "30 ngày kể từ ngày đổi.",
    exchangePolicy:
      "Không hoàn điểm aDMF nếu mã hết hạn mà chưa sử dụng.",
    accentFrom: "from-cyan-600",
    accentTo: "to-sky-500",
    badgeText: "TOOL VOUCHER",
  },
  {
    id: "item-mystery-box",
    name: "Túi mù thành viên",
    category: "Túi mù",
    costADMF: 500,
    remaining: 40,
    shortDesc:
      "Hộp quà bất ngờ chứa ngẫu nhiên voucher, tài liệu chuyên sâu hoặc điểm thưởng thêm.",
    fullDesc:
      "Túi mù thành viên mang đến trải nghiệm khám phá thú vị với cơ hội nhận các phần quà giá trị như voucher, ebook hoặc điểm thưởng cộng đồng.",
    usageGuide:
      "Mở Túi mù ngay sau khi xác nhận đổi để xem vật phẩm ngẫu nhiên được trao vào tài khoản của bạn.",
    conditions:
      "Giá trị vật phẩm bên trong có thể thay đổi theo từng đợt mở thưởng ngẫu nhiên.",
    validity: "Sử dụng phần quà nhận được trong vòng 30 ngày.",
    exchangePolicy:
      "Kết quả mở túi mù được ghi nhận tự động và không áp dụng đổi trả.",
    accentFrom: "from-fuchsia-600",
    accentTo: "to-pink-500",
    badgeText: "MYSTERY BOX",
  },
  {
    id: "item-mmo-course",
    name: "Khóa học MMO",
    category: "Khóa học",
    costADMF: 1500,
    remaining: 35,
    shortDesc:
      "Khóa học nền tảng bài bản giúp nắm vững tư duy hệ thống, phân tích thị trường và vận hành.",
    fullDesc:
      "Khóa học MMO bao gồm chuỗi bài giảng video và tài liệu thực hành từng bước, phù hợp cho người muốn xây dựng nền tảng làm việc bài bản.",
    usageGuide:
      "Truy cập khu vực học tập thành viên bằng tài khoản của bạn ngay khi quá trình quy đổi hoàn tất.",
    conditions: "Dành cho mục đích học tập cá nhân của chủ tài khoản thành viên.",
    validity:
      "Truy cập trọn đời trong suốt thời gian vận hành khóa học trên nền tảng.",
    exchangePolicy:
      "Không chia sẻ hoặc phát tán tài khoản học tập ra bên ngoài cộng đồng.",
    accentFrom: "from-blue-700",
    accentTo: "to-indigo-600",
    badgeText: "ACADEMY COURSE",
  },
  {
    id: "item-mmo-ebook",
    name: "Ebook hệ thống MMO",
    category: "Ebook",
    costADMF: 300,
    remaining: 200,
    shortDesc:
      "Cẩm nang tổng hợp checklist, quy trình chuẩn hóa và bài học thực tiễn dễ áp dụng.",
    fullDesc:
      "Ebook hệ thống MMO trình bày cô đọng các mô hình tổ chức công việc, quản lý thời gian và kiểm soát chất lượng dự án.",
    usageGuide:
      "Tải trực tiếp file tài liệu định dạng PDF/EPUB sau khi đổi thành công.",
    conditions: "Bản quyền thuộc về cộng đồng thành viên DMF NETWORK.",
    validity: "Không giới hạn thời gian đọc sau khi tải về.",
    exchangePolicy:
      "Vui lòng không thương mại hóa hoặc đăng tải lại công khai file ebook.",
    accentFrom: "from-slate-700",
    accentTo: "to-slate-900",
    badgeText: "HANDBOOK PDF",
  },
];

export const INITIAL_FULL_TASKS: FullTaskItem[] = [
  {
    id: "task-1",
    title: "Hoàn thiện hồ sơ",
    rewardVDMF: 100,
    status: "completed",
    statusLabel: "đã hoàn thành",
    description:
      "Cập nhật đầy đủ thông tin cá nhân, ảnh đại diện và kênh liên hệ thành viên.",
  },
  {
    id: "task-2",
    title: "Xác minh email",
    rewardVDMF: 100,
    status: "completed",
    statusLabel: "đã hoàn thành",
    description:
      "Xác nhận địa chỉ email chính chủ để nhận thông báo quan trọng từ hệ thống.",
  },
  {
    id: "task-3",
    title: "Khám phá cửa hàng",
    rewardVDMF: 50,
    status: "completed",
    statusLabel: "đã hoàn thành",
    description:
      "Truy cập Cửa hàng quyền lợi và xem chi tiết ít nhất 02 quyền lợi thành viên.",
  },
  {
    id: "task-4",
    title: "Mời một người bạn",
    rewardVDMF: 200,
    status: "in_progress",
    statusLabel: "đang thực hiện",
    description:
      "Chia sẻ link giới thiệu của bạn và có 01 người bạn đăng ký tài khoản thành công.",
  },
  {
    id: "task-5",
    title: "Xem video giới thiệu DMF NETWORK",
    rewardVDMF: 100,
    status: "incomplete",
    statusLabel: "chưa hoàn thành",
    description:
      "Xem trọn vẹn video giới thiệu tổng quan về DMF NETWORK và cách tích lũy vDMF/aDMF.",
  },
  {
    id: "task-6",
    title: "Đọc tài liệu 601 Protocol",
    rewardVDMF: 150,
    status: "incomplete",
    statusLabel: "chưa hoàn thành",
    description:
      "Đọc tài liệu tổng quan hệ sinh thái 601 Protocol và hoàn thành xác nhận đã đọc.",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Bảo trì cửa hàng lúc 02:00 ngày 21/12/2026",
    description:
      "Hệ thống Cửa hàng quyền lợi sẽ tạm ngưng cập nhật khoảng 30 phút để nâng cấp tốc độ xử lý.",
    time: "2 giờ trước",
    read: false,
    tag: "Hệ thống",
  },
  {
    id: "notif-2",
    title: "3 quyền lợi mới đã được thêm",
    description:
      "Bổ sung thêm Tài khoản AI Starter, Túi mù thành viên và Ebook hệ thống MMO với số lượng ưu đãi.",
    time: "1 ngày trước",
    read: false,
    tag: "Cửa hàng",
  },
  {
    id: "notif-3",
    title: "Chiến dịch 120.000.000 VNĐ đã cập nhật phân bổ vốn",
    description:
      "DMF NETWORK / CAMPAIGN 01 đã ghi nhận 45.000.000 VNĐ và cập nhật bảng phân bổ ngân sách đầu tư.",
    time: "3 ngày trước",
    read: false,
    tag: "Chiến dịch",
  },
  {
    id: "notif-4",
    title: "Báo cáo quỹ cộng đồng tháng 11 đã cập nhật",
    description:
      "Báo cáo minh bạch thu/chi Quỹ cộng đồng tháng 11/2026 đã sẵn sàng để xem và tải xuống.",
    time: "5 ngày trước",
    read: true,
    tag: "Quỹ cộng đồng",
  },
];

export const PROTOCOL_PROJECTS: ProtocolProject[] = [
  {
    id: "proj-601",
    name: "601 Protocol",
    url: CONFIG.protocol601,
    statusLabel: "Hoạt động",
    statusVariant: "active",
    codeBadge: "601",
    description:
      "Nền tảng khung tiêu chuẩn và kiến trúc kết nối các dự án thành viên, chương trình điểm thưởng và tài nguyên số.",
  },
  {
    id: "proj-dmf",
    name: "DMF NETWORK",
    url: CONFIG.dmfNetwork,
    statusLabel: "Đang diễn ra",
    statusVariant: "ongoing",
    codeBadge: "DMF",
    description:
      "Mạng lưới thành viên trung tâm triển khai chiến dịch cộng đồng, nhiệm vụ tương tác, check-in, staking mô phỏng và đổi quyền lợi.",
  },
  {
    id: "proj-academy",
    name: "601 Academy",
    url: CONFIG.academy601,
    statusLabel: "Sắp ra mắt",
    statusVariant: "coming_soon",
    codeBadge: "ACADEMY",
    description:
      "Trung tâm đào tạo kỹ năng thực chiến, lộ trình học tập có cấu trúc và thư viện case study cho thành viên.",
  },
  {
    id: "proj-tools",
    name: "601 Tools",
    url: CONFIG.tools601,
    statusLabel: "Sắp ra mắt",
    statusVariant: "coming_soon",
    codeBadge: "TOOLS",
    description:
      "Bộ công cụ tiện ích hỗ trợ tự động hóa quy trình, quản lý năng suất và tối ưu vận hành hằng ngày.",
  },
];

export const FUND_SUMMARY = {
  balanceVND: 18500000,
  allocationNote: "Đã trích lập tháng 12/2026",
  totalSupportedVND: 7250000,
  supportedMembersCount: 38,
  description:
    "Đây là quỹ được trích lập từ thu nhập cá nhân hàng tháng để hỗ trợ đổi quyền lợi cho thành viên.",
};

export const FUND_CHART_DATA: FundMonthlyChartPoint[] = [
  { month: "Th07", inflow: 4000000, outflow: 1100000 },
  { month: "Th08", inflow: 4500000, outflow: 1450000 },
  { month: "Th09", inflow: 4500000, outflow: 1500000 },
  { month: "Th10", inflow: 5000000, outflow: 1600000 },
  { month: "Th11", inflow: 5250000, outflow: 1600000 },
  { month: "Th12", inflow: 5500000, outflow: 0 },
];

export const FUND_ACTIVITY_LOGS: FundActivityLog[] = [
  {
    id: "flog-1",
    date: "15/12/2026",
    description: "Trích lập định kỳ từ thu nhập cá nhân tháng 12/2026",
    amountText: "+5.500.000 VNĐ",
    type: "inflow",
  },
  {
    id: "flog-2",
    date: "05/12/2026",
    description: "Hỗ trợ trợ giá đổi quyền lợi cho 06 thành viên tích cực",
    amountText: "-1.200.000 VNĐ",
    type: "support",
  },
  {
    id: "flog-3",
    date: "28/11/2026",
    description: "Hoàn tất báo cáo tổng kết Quỹ cộng đồng tháng 11/2026",
    amountText: "Báo cáo",
    type: "inflow",
  },
  {
    id: "flog-4",
    date: "15/11/2026",
    description: "Hỗ trợ đổi Gói tín dụng & Voucher cho 12 thành viên",
    amountText: "-1.600.000 VNĐ",
    type: "support",
  },
];

export const FUND_REPORTS: FundFinancialReport[] = [
  {
    id: "rep-11-2026",
    title: "Báo cáo tháng 11/2026",
    period: "11/2026",
    inflowText: "5.250.000 VNĐ",
    supportText: "1.600.000 VNĐ",
    membersSupported: 12,
    summary:
      "Trong tháng 11/2026, Quỹ cộng đồng ghi nhận khoản trích lập 5.250.000 VNĐ và đã hỗ trợ 1.600.000 VNĐ cho 12 lượt đổi quyền lợi của thành viên.",
    fileName: "Bao-cao-Quy-cong-dong-11-2026.txt",
  },
  {
    id: "rep-10-2026",
    title: "Báo cáo tháng 10/2026",
    period: "10/2026",
    inflowText: "5.000.000 VNĐ",
    supportText: "1.600.000 VNĐ",
    membersSupported: 14,
    summary:
      "Trong tháng 10/2026, Quỹ cộng đồng trích lập 5.000.000 VNĐ và hỗ trợ 1.600.000 VNĐ giúp 14 thành viên tiếp cận khóa học, voucher và tín dụng.",
    fileName: "Bao-cao-Quy-cong-dong-10-2026.txt",
  },
  {
    id: "rep-09-2026",
    title: "Báo cáo tháng 09/2026",
    period: "09/2026",
    inflowText: "4.500.000 VNĐ",
    supportText: "1.500.000 VNĐ",
    membersSupported: 12,
    summary:
      "Trong tháng 09/2026, Quỹ cộng đồng trích lập 4.500.000 VNĐ và giải ngân hỗ trợ quyền lợi 1.500.000 VNĐ cho 12 thành viên cộng đồng.",
    fileName: "Bao-cao-Quy-cong-dong-09-2026.txt",
  },
];

export const TOP_5_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: "Minh Khôi", invitedCount: 68, estimatedReward: "5.000 vDMF" },
  { rank: 2, name: "Thanh Thảo", invitedCount: 54, estimatedReward: "3.500 vDMF" },
  { rank: 3, name: "Quốc Bảo", invitedCount: 41, estimatedReward: "2.500 vDMF" },
  { rank: 4, name: "Phương Vy", invitedCount: 33, estimatedReward: "1.500 vDMF" },
  { rank: 5, name: "Gia Huy", invitedCount: 29, estimatedReward: "1.000 vDMF" },
];

export const PROTOCOL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "DMF NETWORK kết nối chặt chẽ với hệ sinh thái nào dưới đây?",
    options: [
      "601 Protocol",
      "Một sàn giao dịch bên ngoài",
      "Hệ thống ngân hàng trung ương",
    ],
    correctIndex: 0,
  },
  {
    id: 2,
    question: "Tỷ lệ quy đổi điểm thưởng vDMF sang aDMF trên ví là bao nhiêu?",
    options: ["5 vDMF = 1 aDMF", "100 vDMF = 1 aDMF", "1 vDMF = 5 aDMF"],
    correctIndex: 0,
  },
  {
    id: 3,
    question: "Quỹ cộng đồng trong DMF NETWORK được hình thành từ nguồn nào?",
    options: [
      "Quỹ trích lập từ thu nhập cá nhân hàng tháng để hỗ trợ đổi quyền lợi cho thành viên",
      "Thuế bắt buộc của người dùng",
      "Khoản vay ngắn hạn",
    ],
    correctIndex: 0,
  },
];

export const INITIAL_REFERRAL_FRIENDS: ReferralFriend[] = [
  {
    id: "ref-1",
    name: "Trần Linh",
    status: "activated",
    statusLabel: "đã kích hoạt",
    rewardText: "+800 vDMF",
    joinedAt: "14/12/2026",
  },
  {
    id: "ref-2",
    name: "Hoàng Phúc",
    status: "pending",
    statusLabel: "chờ kích hoạt",
    joinedAt: "16/12/2026",
  },
  {
    id: "ref-3",
    name: "Minh Anh",
    status: "activated",
    statusLabel: "đã kích hoạt",
    rewardText: "+800 vDMF",
    joinedAt: "10/12/2026",
  },
  {
    id: "ref-4",
    name: "Ngọc Anh",
    status: "activated",
    statusLabel: "đã kích hoạt",
    rewardText: "+800 vDMF",
    joinedAt: "06/12/2026",
  },
];

export const INITIAL_STAKING_HISTORY: StakingHistoryEntry[] = [
  {
    id: "stk-init-1",
    action: "Khởi tạo mô phỏng Staking",
    amountText: "0 aDMF",
    durationText: "Sẵn sàng (30 ngày)",
    date: "17/12/2026",
    note: "Số lượng mẫu đề xuất: 2.000 aDMF • Tỷ lệ hiển thị 0,2%/ngày",
  },
];

export function getCheckinRewardForDay(streakDay: number): number {
  const day = Math.max(1, Math.floor(streakDay));
  if (day === 1) return 5;
  const reward = 5 + (day - 1) * 3;
  return Math.min(20, reward);
}

// ============================================================================
// TOAST CONTAINER
// ============================================================================
interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  variant?: "success" | "info" | "warning";
}

function ToastContainer({ toasts }: { toasts: ToastMessage[] }) {
  if (toasts.length === 0) return null;
  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full px-3 sm:px-0 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto rounded-xl border p-3.5 shadow-lg backdrop-blur-md transition-all bg-white/95 ${
            t.variant === "warning"
              ? "border-amber-200 text-amber-950"
              : t.variant === "info"
              ? "border-indigo-200 text-slate-900"
              : "border-emerald-200 text-slate-900"
          }`}
        >
          <div className="flex items-start gap-2.5">
            <span
              className={`mt-0.5 h-2.5 w-2.5 rounded-full shrink-0 ${
                t.variant === "warning"
                  ? "bg-amber-500"
                  : t.variant === "info"
                  ? "bg-indigo-600"
                  : "bg-emerald-600"
              }`}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-snug">{t.title}</p>
              {t.description && (
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {t.description}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// COMPONENT 1: DashboardSidebar
// ============================================================================
interface DashboardSidebarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadNotifications: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function DashboardSidebar({
  activeTab,
  onSelectTab,
  unreadNotifications,
  mobileOpen,
  onCloseMobile,
}: DashboardSidebarProps) {
  const getIcon = (id: TabId) => {
    switch (id) {
      case "overview":
        return <LayoutDashboard className="w-4 h-4 shrink-0" />;
      case "wallet":
        return <Wallet className="w-4 h-4 shrink-0" />;
      case "store":
        return <ShoppingBag className="w-4 h-4 shrink-0" />;
      case "tasks":
        return <CheckSquare className="w-4 h-4 shrink-0" />;
      case "checkin":
        return <CalendarCheck className="w-4 h-4 shrink-0" />;
      case "notifications":
        return <Bell className="w-4 h-4 shrink-0" />;
      case "protocol":
        return <Layers className="w-4 h-4 shrink-0" />;
      case "documents":
        return <FileText className="w-4 h-4 shrink-0" />;
      case "events":
        return <Calendar className="w-4 h-4 shrink-0" />;
      case "staking":
        return <TrendingUp className="w-4 h-4 shrink-0" />;
      case "referral":
        return <UserPlus className="w-4 h-4 shrink-0" />;
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80 select-none">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white font-bold text-sm shadow-sm shrink-0">
            DMF
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold tracking-tight text-slate-900 truncate">
              DMF NETWORK
            </div>
            <div className="text-[11px] font-medium text-emerald-700 truncate">
              601 Protocol Member
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
          aria-label="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav
        className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
        aria-label="Danh mục điều hướng"
      >
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Menu thành viên
        </div>
        {NAV_ITEMS.map((item, idx) => {
          const isActive = activeTab === item.id;
          const badge =
            item.id === "notifications" && unreadNotifications > 0
              ? unreadNotifications
              : undefined;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
                  : "text-slate-600 hover:bg-slate-100/90 hover:text-slate-900"
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  className={`${
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-emerald-600 transition-colors"
                  }`}
                >
                  {getIcon(item.id)}
                </span>
                <span className="truncate">
                  {idx + 1}. {item.label}
                </span>
              </span>
              {badge !== undefined && (
                <span
                  className={`px-2 py-0.5 text-[11px] font-bold rounded-full shrink-0 ${
                    isActive
                      ? "bg-white text-emerald-700"
                      : "bg-rose-500 text-white"
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-100 bg-slate-50/70">
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:fixed lg:inset-y-0 lg:left-0 z-30">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}

// ============================================================================
// COMPONENT 2: DashboardHeader
// ============================================================================
interface DashboardHeaderProps {
  user: UserProfile;
  activeTabLabel: string;
  unreadNotifications: number;
  onOpenMobileMenu: () => void;
  onClickNotifications: () => void;
  onClickLogout: () => void;
}

export function DashboardHeader({
  user,
  activeTabLabel,
  unreadNotifications,
  onOpenMobileMenu,
  onClickNotifications,
  onClickLogout,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
          aria-label="Mở menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
              {activeTabLabel}
            </h1>
          </div>
          <p className="hidden sm:block text-xs text-slate-500 truncate">
            DMF NETWORK Member Portal • Hệ sinh thái 601 Protocol
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={onClickNotifications}
          className="relative p-2.5 rounded-xl border border-slate-200/90 bg-white text-slate-600 hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50/40 transition-all"
          title="Thông báo"
          aria-label="Thông báo"
        >
          <Bell className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          {unreadNotifications > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
              {unreadNotifications}
            </span>
          )}
        </button>

        <div className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-emerald-600 to-indigo-600 text-white font-bold text-xs sm:text-sm flex items-center justify-center shadow-xs shrink-0">
            {user.avatarInitials}
          </div>
          <div className="hidden sm:block text-left leading-tight">
            <div className="text-xs sm:text-sm font-semibold text-slate-900">
              {user.fullName}
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-200/70 mt-0.5">
              <Award className="w-3 h-3 text-amber-600" />
              <span>{user.tier}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClickLogout}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-all"
          title="Đăng xuất"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span className="hidden md:inline">Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}

// ============================================================================
// COMPONENT 3: StatCard
// ============================================================================
interface StatCardProps {
  label: string;
  value: string;
  sublabel?: string;
  icon: React.ReactNode;
  accentClass?: string;
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  accentClass = "bg-emerald-50 text-emerald-700 border-emerald-200/60",
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-slate-300/90 transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500 truncate">{label}</p>
          <p className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 break-words">
            {value}
          </p>
          {sublabel && (
            <p className="mt-1 text-xs text-slate-500 truncate">{sublabel}</p>
          )}
        </div>
        <div
          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${accentClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 4: CampaignProgress
// ============================================================================
interface CampaignProgressProps {
  campaign: CampaignData;
  onQuickBuyDMF?: () => void;
}

export function CampaignProgress({
  campaign,
  onQuickBuyDMF,
}: CampaignProgressProps) {
  const [outcomeBusy, setOutcomeBusy] = useState(false);
  const [outcomeMessage, setOutcomeMessage] = useState("");
  const outcomeOpen = campaign.status === "Đang diễn ra" && new Date(campaign.endDate).getTime() <= Date.now() && campaign.soldDMF < campaign.totalSupplyDMF;
  const chooseOutcome = async (choice: "EXTEND" | "REFUND") => { setOutcomeBusy(true); setOutcomeMessage(""); try { const result = await api.chooseCampaignOutcome(campaign.id, choice, 30); setOutcomeMessage(choice === "EXTEND" ? "Đã ghi nhận lựa chọn gia hạn, chờ Admin xác nhận." : `Yêu cầu hoàn tiền đã ghi nhận${result.refundVnd ? `: ${formatVND(result.refundVnd)}` : ""}.`); } catch (error) { setOutcomeMessage(error instanceof Error ? error.message : "Không thể gửi lựa chọn."); } finally { setOutcomeBusy(false); } };
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {campaign.status}
            </span>
          </div>
          <h2 className="mt-2 text-lg sm:text-xl font-bold text-slate-900">
            {campaign.name}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
            Kết thúc:{" "}
            <strong className="text-slate-900">{campaign.endDate}</strong>
          </div>
          {onQuickBuyDMF && (
            <button
              type="button"
              onClick={onQuickBuyDMF}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-xs"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Mua DMF</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <div className="text-sm font-semibold text-slate-800">
            Đã huy động:{" "}
            <span className="text-emerald-700 font-bold">
              {formatVND(campaign.raisedVND)}
            </span>{" "}
            <span className="text-slate-400 font-normal">/</span>{" "}
            <span className="text-slate-600">{formatVND(campaign.goalVND)}</span>
          </div>
          <div className="text-sm font-bold text-emerald-700">
            Tiến độ: {formatPercent(campaign.progressPercent)}
          </div>
        </div>

        <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200/60">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500 transition-all duration-500"
            style={{
              width: `${Math.min(100, Math.max(0, campaign.progressPercent))}%`,
            }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/70">
          <div className="text-xs text-slate-500">Tổng cung chiến dịch</div>
          <div className="mt-1 text-base font-bold text-slate-900">
            {formatDMF(campaign.totalSupplyDMF)}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/60">
          <div className="text-xs text-emerald-700 font-medium">
            Số DMF đã bán
          </div>
          <div className="mt-1 text-base font-bold text-emerald-800">
            {formatDMF(campaign.soldDMF)}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200/60">
          <div className="text-xs text-indigo-700 font-medium">
            Số DMF còn lại
          </div>
          <div className="mt-1 text-base font-bold text-indigo-800">
            {formatDMF(campaign.remainingDMF)}
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>Thời gian chiến dịch: {campaign.period}</span>
        <span>Ngày kết thúc chiến dịch: {campaign.endDate}</span>
      </div>
      {outcomeOpen && <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4"><p className="text-sm font-semibold text-amber-900">Chiến dịch chưa đạt KPI sau ngày kết thúc</p><p className="mt-1 text-xs leading-5 text-amber-800">Bạn có thể chọn gia hạn hoặc yêu cầu hoàn tiền theo điều khoản chương trình. DMF phải còn nguyên để đủ điều kiện hoàn.</p><div className="mt-3 flex flex-wrap gap-2"><button disabled={outcomeBusy} onClick={() => chooseOutcome("EXTEND")} className="rounded-xl bg-amber-600 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50">Tiếp tục chờ và gia hạn</button><button disabled={outcomeBusy} onClick={() => chooseOutcome("REFUND")} className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-800 disabled:opacity-50">Hoàn tiền + 12%/năm</button></div>{outcomeMessage && <p className="mt-2 text-xs text-amber-900">{outcomeMessage}</p>}</div>}
    </div>
  );
}

// ============================================================================
// COMPONENT 4B: BudgetAllocationSection
// ============================================================================
interface BudgetAllocationSectionProps {
  goalVND: number;
  items: BudgetAllocationItem[];
  videoUrl: string;
  onChangeVideoUrl: (url: string) => void;
  showVideo: boolean;
  onToggleVideo: () => void;
}

export function BudgetAllocationSection({
  goalVND,
  items,
  videoUrl,
  onChangeVideoUrl,
  showVideo,
  onToggleVideo,
}: BudgetAllocationSectionProps) {
  const [draftUrl, setDraftUrl] = useState(videoUrl);

  useEffect(() => {
    setDraftUrl(videoUrl);
  }, [videoUrl]);

  const embedUrl = useMemo(
    () => extractYouTubeEmbedUrl(videoUrl),
    [videoUrl]
  );

  const totalPercent = useMemo(
    () => items.reduce((acc, item) => acc + item.percentage, 0),
    [items]
  );

  const totalAllocatedVND = useMemo(
    () => items.reduce((acc, item) => acc + item.amountVND, 0),
    [items]
  );

  const handleApplyVideo = (e: React.FormEvent) => {
    e.preventDefault();
    onChangeVideoUrl(draftUrl);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200/70 flex items-center justify-center shrink-0">
            <PieChart className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Bảng phân bổ ngân sách đầu tư
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Cơ cấu dự kiến cho mục tiêu chiến dịch{" "}
              <strong className="text-slate-800">{formatVND(goalVND)}</strong>.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleVideo}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors shrink-0 self-start sm:self-auto"
        >
          <Video className="w-4 h-4 text-indigo-600" />
          <span>{showVideo ? "Ẩn video phân tích" : "Hiện video phân tích"}</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200/80 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-3 pr-4">Hạng mục phân bổ</th>
              <th className="py-3 px-4">Tỷ trọng</th>
              <th className="py-3 px-4">Ngân sách dự kiến</th>
              <th className="py-3 pl-4 hidden md:table-cell">Mục tiêu sử dụng</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {items.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-slate-50/80 transition-colors"
              >
                <td className="py-3.5 pr-4 font-semibold text-slate-900">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${row.colorClass}`}
                    />
                    <span>{row.category}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 w-9">
                      {formatPercent(row.percentage)}
                    </span>
                    <div className="w-16 h-2 rounded-full bg-slate-100 overflow-hidden hidden sm:block">
                      <div
                        className={`h-full rounded-full ${row.colorClass}`}
                        style={{ width: `${row.percentage}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-bold text-emerald-700 whitespace-nowrap">
                  {formatVND(row.amountVND)}
                </td>
                <td className="py-3.5 pl-4 text-slate-600 hidden md:table-cell">
                  {row.note}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-200 bg-slate-50/90 text-xs sm:text-sm font-bold text-slate-900">
              <td className="py-3 px-4 rounded-l-xl">Tổng ngân sách chiến dịch</td>
              <td className="py-3 px-4">{formatPercent(totalPercent)}</td>
              <td className="py-3 px-4 text-emerald-700">
                {formatVND(totalAllocatedVND)}
              </td>
              <td className="py-3 px-4 rounded-r-xl text-xs font-medium text-slate-500 hidden md:table-cell">
                Kế hoạch phân bổ chiến dịch 120.000.000 VNĐ
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {showVideo && (
        <div className="pt-2 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                <Video className="w-3 h-3" />
                Video phân tích chi tiết (Video mẫu)
              </span>
              <p className="text-xs text-slate-500 mt-1">
                Dán link YouTube video chính vào ô bên dưới để thay thế nhanh hoặc
                cập nhật tại{" "}
                <code className="text-slate-700">
                  CONFIG.defaultAnalysisVideoUrl
                </code>
                .
              </p>
            </div>
          </div>

          <form
            onSubmit={handleApplyVideo}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="url"
              value={draftUrl}
              onChange={(e) => setDraftUrl(e.target.value)}
              placeholder="Dán link YouTube video phân tích chính tại đây..."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm text-slate-800 focus:border-indigo-600 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shrink-0"
            >
              Cập nhật video mẫu
            </button>
          </form>

          {embedUrl ? (
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xs">
              <iframe
                src={embedUrl}
                title="Video phân tích chi tiết bảng phân bổ ngân sách"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <Video className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">
                Link YouTube chưa hợp lệ hoặc đang trống
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Vui lòng nhập đường dẫn YouTube hợp lệ.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// COMPONENT 5: StoreCard
// ============================================================================
interface StoreCardProps {
  item: StoreRewardItem;
  userADMF: number;
  onViewDetail: (item: StoreRewardItem) => void;
  onQuickRedeem: (item: StoreRewardItem) => void;
}

export function StoreCard({
  item,
  userADMF,
  onViewDetail,
  onQuickRedeem,
}: StoreCardProps) {
  const canAfford = userADMF >= item.costADMF && item.remaining > 0;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col">
      <div
        className={`relative h-36 bg-gradient-to-br ${item.accentFrom} ${item.accentTo} p-4 flex flex-col justify-between text-white`}
      >
        {item.image && <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
        {item.image && <div className="absolute inset-0 bg-slate-950/25" aria-hidden="true" />}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-xs text-[11px] font-semibold tracking-wide">
            {item.category}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-black/20 text-[10px] font-bold tracking-wider uppercase">
            {item.badgeText}
          </span>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-2">
          <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-xs border border-white/25 flex items-center justify-center">
            <Gift className="w-5 h-5 text-white" />
          </div>
          <span className="text-xs font-semibold bg-white/95 text-slate-900 px-2.5 py-1 rounded-full shadow-xs">
            Còn {formatNumber(item.remaining)}
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 line-clamp-1">
            {item.name}
          </h3>
          <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {item.shortDesc}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-500">Điểm quy đổi</span>
            <span className="text-sm font-bold text-emerald-700">
              {formatADMF(item.costADMF)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetail(item)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Xem chi tiết</span>
            </button>
            <button
              type="button"
              onClick={() => onQuickRedeem(item)}
              disabled={!canAfford}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                canAfford
                  ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-2xs"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Đổi ngay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 6: StoreDetailModal
// ============================================================================
interface StoreDetailModalProps {
  item: StoreRewardItem | null;
  userADMF: number;
  onClose: () => void;
  onConfirmRedeem: (item: StoreRewardItem) => void;
}

export function StoreDetailModal({
  item,
  userADMF,
  onClose,
  onConfirmRedeem,
}: StoreDetailModalProps) {
  if (!item) return null;

  const canAfford = userADMF >= item.costADMF && item.remaining > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div
          className={`p-5 bg-gradient-to-br ${item.accentFrom} ${item.accentTo} text-white flex items-start justify-between gap-4`}
        >
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/20 mb-2">
              {item.category} • Còn {formatNumber(item.remaining)}
            </span>
            <h2 className="text-xl font-bold">{item.name}</h2>
            <p className="mt-1 text-sm font-semibold text-white/95">
              Cần: {formatADMF(item.costADMF)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
            aria-label="Đóng modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-sm">
          <div>
            <h4 className="font-semibold text-slate-900 mb-1">Mô tả</h4>
            <p className="text-slate-600 leading-relaxed">{item.fullDesc}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <h4 className="font-semibold text-slate-900 mb-1">
              Hướng dẫn sử dụng
            </h4>
            <p className="text-slate-600 leading-relaxed">{item.usageGuide}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <h4 className="font-semibold text-slate-900 mb-1">Điều kiện</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.conditions}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <h4 className="font-semibold text-slate-900 mb-1">Thời hạn</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.validity}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/70">
            <h4 className="font-semibold text-amber-950 mb-1">
              Chính sách đổi
            </h4>
            <p className="text-xs text-amber-900/85 leading-relaxed">
              {item.exchangePolicy}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
            <span>Số dư aDMF hiện tại của bạn:</span>
            <strong className="text-slate-800">{formatADMF(userADMF)}</strong>
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Đóng
          </button>
          <button
            type="button"
            disabled={!canAfford}
            onClick={() => onConfirmRedeem(item)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              canAfford
                ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            {item.remaining <= 0
              ? "Đã hết số lượng"
              : userADMF < item.costADMF
              ? "Không đủ aDMF"
              : "Xác nhận đổi"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 7: ProtocolProjectCard
// ============================================================================
interface ProtocolProjectCardProps {
  project: ProtocolProject;
  onComingSoonNotify: (projectName: string) => void;
}

export function ProtocolProjectCard({
  project,
  onComingSoonNotify,
}: ProtocolProjectCardProps) {
  const statusStyles = {
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    ongoing: "bg-indigo-50 text-indigo-700 border-indigo-200",
    coming_soon: "bg-amber-50 text-amber-700 border-amber-200",
  }[project.statusVariant];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {project.image ? <img src={project.image} alt="" className="w-11 h-11 rounded-xl object-cover shrink-0 shadow-xs" /> : <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-900 to-emerald-800 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">{project.codeBadge}</div>}
            <div className="min-w-0">
              {project.url ? <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-base font-bold text-slate-900 truncate hover:text-emerald-700" title="Mở liên kết dự án">{project.name}</a> : <h3 className="text-base font-bold text-slate-900 truncate">{project.name}</h3>}
              <span
                className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusStyles}`}
              >
                {project.statusLabel}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-xs text-slate-400 truncate">
          {project.url ? project.url : "Coming soon"}
        </span>

        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shrink-0"
          >
            <span>Tìm hiểu thêm</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onComingSoonNotify(project.name)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors shrink-0"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Coming soon</span>
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 8: FundReportCard
// ============================================================================
interface FundReportCardProps {
  report: FundFinancialReport;
  onViewReport: (report: FundFinancialReport) => void;
  onDownloadReport: (report: FundFinancialReport) => void;
}

export function FundReportCard({
  report,
  onViewReport,
  onDownloadReport,
}: FundReportCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center justify-center shrink-0">
          <FileText className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-sm sm:text-base font-bold text-slate-900">
            {report.title}
          </h4>
          <p className="mt-1 text-xs text-slate-500">
            Trích lập:{" "}
            <strong className="text-slate-700">{report.inflowText}</strong> • Đã
            hỗ trợ:{" "}
            <strong className="text-emerald-700">{report.supportText}</strong> (
            {report.membersSupported} thành viên)
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onViewReport(report)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Xem báo cáo</span>
        </button>
        <button
          type="button"
          onClick={() => onDownloadReport(report)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Tải báo cáo</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 9: EventCard
// ============================================================================
interface EventCardProps {
  title: string;
  statusText: string;
  timeText: string;
  rewardText: string;
  description: string;
  children?: React.ReactNode;
  footerActions: React.ReactNode;
}

export function EventCard({
  title,
  statusText,
  timeText,
  rewardText,
  description,
  children,
  footerActions,
}: EventCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            {statusText}
          </span>
          <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {timeText}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {description}
        </p>

        <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200/80 text-xs font-bold">
          <Award className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{rewardText}</span>
        </div>

        {children && <div className="mt-4">{children}</div>}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
        {footerActions}
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 10: StakingCalculator
// ============================================================================
interface StakingCalculatorProps {
  availableADMF: number;
  stakedADMF: number;
  amountInput: number;
  onChangeAmount: (val: number) => void;
  days: StakingDurationDays;
  onChangeDays: (d: StakingDurationDays) => void;
  onStakeSubmit: () => void;
  activePositions: ActiveStakePosition[];
  history: StakingHistoryEntry[];
}

export function StakingCalculator({
  availableADMF,
  stakedADMF,
  amountInput,
  onChangeAmount,
  days,
  onChangeDays,
  onStakeSubmit,
  activePositions,
  history,
}: StakingCalculatorProps) {
  const calc = useMemo(
    () => calculateSimulatedStaking(amountInput, days, 0.002),
    [amountInput, days]
  );

  const sample30 = useMemo(
    () => calculateSimulatedStaking(2000, 30, 0.002),
    []
  );

  const canStake = amountInput > 0 && amountInput <= availableADMF;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="aDMF khả dụng"
          value={formatADMF(availableADMF)}
          icon={<Wallet className="w-5 h-5" />}
        />
        <StatCard
          label="Đang stake"
          value={formatADMF(stakedADMF)}
          icon={<TrendingUp className="w-5 h-5" />}
          accentClass="bg-indigo-50 text-indigo-700 border-indigo-200/60"
        />
        <StatCard
          label="Thưởng tăng trưởng aDMF"
          value="0,2%/ngày"
          icon={<Info className="w-5 h-5" />}
          accentClass="bg-amber-50 text-amber-700 border-amber-200/60"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Bộ tính toán Staking aDMF
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Số lượng mẫu: 2.000 aDMF • Thời gian khóa: 30 ngày • Số dư dự kiến
            khoảng {formatADMF(sample30.estimatedBalance)}.
          </p>

          <div className="mt-5">
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="stake-amount-input"
                className="text-xs sm:text-sm font-semibold text-slate-700"
              >
                Số lượng aDMF muốn staking
              </label>
              <button
                type="button"
                onClick={() => onChangeAmount(2000)}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                Dùng mẫu 2.000 aDMF
              </button>
            </div>
            <div className="relative">
              <input
                id="stake-amount-input"
                type="number"
                min={1}
                max={availableADMF}
                value={amountInput || ""}
                onChange={(e) => {
                  const num = parseInt(e.target.value, 10);
                  onChangeAmount(Number.isNaN(num) ? 0 : Math.max(0, num));
                }}
                placeholder="Nhập số lượng aDMF (ví dụ: 2000)"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-20 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                aDMF
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {[500, 1000, 2000, availableADMF].map((preset, idx) => (
                <button
                  key={`${preset}-${idx}`}
                  type="button"
                  onClick={() => onChangeAmount(preset)}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  {idx === 3
                    ? `Tối đa (${formatNumber(preset)})`
                    : formatADMF(preset)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <span className="block text-xs sm:text-sm font-semibold text-slate-700 mb-2">
              Thời gian khóa
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {([7, 30, 90] as StakingDurationDays[]).map((d) => {
                const active = days === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onChangeDays(d)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                      active
                        ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {d} ngày
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-slate-600">Tỷ lệ tăng trưởng:</span>
              <span className="font-semibold text-slate-900">
                0,2%/ngày ({days} ngày)
              </span>
            </div>
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-slate-600">
                Phần tăng trưởng ước tính:
              </span>
              <span className="font-bold text-emerald-700">
                +{formatADMF(calc.estimatedProfit)}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-sm sm:text-base">
              <span className="font-semibold text-slate-800">
                Số dư dự kiến:
              </span>
              <span className="font-bold text-indigo-700">
                {formatADMF(calc.estimatedBalance)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={!canStake}
            onClick={onStakeSubmit}
            className={`mt-5 w-full py-3 px-4 rounded-xl text-sm font-bold transition-all ${
              canStake
                ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            {amountInput > availableADMF
              ? "Vượt quá số dư aDMF khả dụng"
              : "Stake aDMF"}
          </button>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-900">
                Staking đang hoạt động
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                {activePositions.length} gói
              </span>
            </div>

            {activePositions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-6 text-center">
                <TrendingUp className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">
                  Chưa có gói staking nào đang chạy
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Nhập số lượng aDMF và bấm “Stake aDMF” ở bên cạnh để tạo gói.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {activePositions.map((pos) => (
                  <div
                    key={pos.id}
                    className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">
                        {formatADMF(pos.amount)}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                        Khóa {pos.days} ngày
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 flex items-center justify-between">
                      <span>Tỷ lệ: {pos.dailyRateText}</span>
                      <span>Dự kiến: {formatADMF(pos.estimatedBalance)}</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Tạo lúc: {pos.createdAt}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
            <h3 className="text-base font-bold text-slate-900 mb-3">
              Lịch sử staking
            </h3>
            {history.length === 0 ? (
              <p className="text-xs text-slate-500">Chưa có lịch sử thao tác.</p>
            ) : (
              <div className="space-y-2.5">
                {history.map((h) => (
                  <div
                    key={h.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                        {h.action}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {h.durationText} • {h.date}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {h.note}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 shrink-0">
                      {h.amountText}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 11: ReferralStats
// ============================================================================
interface ReferralStatsProps {
  user: UserProfile;
  friends: ReferralFriend[];
  onCopyLink: () => void;
  onShareSocial: (platform: "facebook" | "telegram" | "zalo") => void;
  copied: boolean;
}

export function ReferralStats({
  user,
  friends,
  onCopyLink,
  onShareSocial,
  copied,
}: ReferralStatsProps) {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Liên kết mời bạn bè của bạn
            </span>
            <h3 className="mt-1 text-lg font-bold text-slate-900">
              Chia sẻ và cùng tích lũy vDMF trên DMF NETWORK
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Người bạn được mời đăng ký và kích hoạt tài khoản thành công sẽ
              được ghi nhận vào danh sách đối soát.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 select-all">
              {user.referralLinkDisplay}
            </div>
            <button
              type="button"
              onClick={onCopyLink}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-2xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Sao chép link</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-medium text-slate-500 mr-1 flex items-center gap-1">
            <Share2 className="w-3.5 h-3.5" />
            Chia sẻ nhanh:
          </span>
          <button
            type="button"
            onClick={() => onShareSocial("facebook")}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Chia sẻ Facebook
          </button>
          <button
            type="button"
            onClick={() => onShareSocial("telegram")}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-white hover:bg-sky-600 transition-colors"
          >
            Chia sẻ Telegram
          </button>
          <button
            type="button"
            onClick={() => onShareSocial("zalo")}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
          >
            Chia sẻ Zalo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Đã mời"
          value={`${formatNumber(user.invitedCount)} người`}
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard
          label="Đã kích hoạt"
          value={`${formatNumber(user.activatedCount)} người`}
          icon={<CheckCircle2 className="w-5 h-5" />}
          accentClass="bg-teal-50 text-teal-700 border-teal-200/60"
        />
        <StatCard
          label="Thu nhập"
          value={formatVDMF(user.referralIncomeVDMF)}
          icon={<Award className="w-5 h-5" />}
          accentClass="bg-indigo-50 text-indigo-700 border-indigo-200/60"
        />
        <StatCard
          label="Đang chờ đối soát"
          value={formatVDMF(user.pendingReconciliationVDMF)}
          icon={<Clock className="w-5 h-5" />}
          accentClass="bg-amber-50 text-amber-700 border-amber-200/60"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <h3 className="text-base font-bold text-slate-900 mb-4">
          Danh sách bạn bè đã mời
        </h3>
        <div className="divide-y divide-slate-100">
          {friends.map((f) => (
            <div
              key={f.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{f.name}</p>
                <p className="text-xs text-slate-500">
                  Tham gia ngày {f.joinedAt}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    f.status === "activated"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}
                >
                  {f.statusLabel}
                </span>
                {f.rewardText && (
                  <span className="text-xs sm:text-sm font-bold text-emerald-700 min-w-[80px] text-right">
                    {f.rewardText}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 12: NotificationList
// ============================================================================
interface NotificationListProps {
  notifications: NotificationItem[];
  onMarkOneRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export function NotificationList({
  notifications,
  onMarkOneRead,
  onMarkAllRead,
}: NotificationListProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Trung tâm thông báo
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
            {unreadCount} chưa đọc
          </span>
        </div>

        <button
          type="button"
          onClick={onMarkAllRead}
          disabled={unreadCount === 0}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
            unreadCount > 0
              ? "bg-emerald-600 text-white hover:bg-emerald-700"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          Đánh dấu tất cả đã đọc
        </button>
      </div>

      {notifications.length === 0 ? (
        <div className="py-12 text-center">
          <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-medium text-slate-600">
            Không có thông báo nào
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100 mt-2">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`py-4 px-3 -mx-3 rounded-xl transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                item.read ? "bg-white" : "bg-emerald-50/40"
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span
                  className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${
                    item.read ? "bg-slate-300" : "bg-emerald-600"
                  }`}
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4
                      className={`text-sm sm:text-base ${
                        item.read
                          ? "font-medium text-slate-700"
                          : "font-bold text-slate-900"
                      }`}
                    >
                      {item.title}
                    </h4>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600">
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                  <span className="mt-1 block text-xs text-slate-400">
                    {item.time}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 sm:pl-3">
                {item.read ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Đã đọc
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onMarkOneRead(item.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50 transition-colors"
                  >
                    Đánh dấu đã đọc
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// COMPONENT 12B: CheckinTab
// ============================================================================
interface CheckinTabProps {
  vdmfBalance: number;
  streakDays: number;
  checkedInToday: boolean;
  onClaimCheckin: () => void;
}

export function CheckinTab({
  vdmfBalance,
  streakDays,
  checkedInToday,
  onClaimCheckin,
}: CheckinTabProps) {
  const nextStreakDay = checkedInToday
    ? streakDays + 1
    : Math.max(1, streakDays);
  const todayReward = getCheckinRewardForDay(nextStreakDay);

  const previewDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, idx) => {
      const dayNumber = idx + 1;
      return {
        day: dayNumber,
        reward: getCheckinRewardForDay(dayNumber),
      };
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/15 text-emerald-100 mb-2">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              Điểm danh hằng ngày • Khởi đầu 5 vDMF, tối đa 20 vDMF
            </span>
            <h2 className="text-xl sm:text-2xl font-bold">
              Check-in giữ chuỗi nhận thưởng vDMF
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 max-w-2xl">
              Ngày đầu tiên nhận <strong>5 vDMF</strong>. Giữ chuỗi điểm danh
              liên tiếp để phần thưởng tăng dần lên tối đa{" "}
              <strong>20 vDMF</strong> mỗi lượt.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={checkedInToday}
              onClick={onClaimCheckin}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                checkedInToday
                  ? "bg-white/20 text-white/75 cursor-not-allowed"
                  : "bg-amber-400 text-slate-950 hover:bg-amber-300 shadow-sm"
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>
                {checkedInToday
                  ? "Đã check-in hôm nay"
                  : `Check-in nhận +${formatVDMF(todayReward)}`}
              </span>
            </button>

          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Số dư vDMF hiện tại"
          value={formatVDMF(vdmfBalance)}
          icon={<Coins className="w-5 h-5" />}
        />
        <StatCard
          label="Chuỗi ngày liên tiếp"
          value={`${formatNumber(streakDays)} ngày`}
          icon={<Flame className="w-5 h-5" />}
          accentClass="bg-amber-50 text-amber-700 border-amber-200/60"
        />
        <StatCard
          label="Mức thưởng lượt này"
          value={`+${formatVDMF(todayReward)}`}
          icon={<Award className="w-5 h-5" />}
          accentClass="bg-indigo-50 text-indigo-700 border-indigo-200/60"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
          Lộ trình tăng thưởng theo chuỗi ngày liên tiếp
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Bắt đầu từ 5 vDMF ở ngày 1 và tăng dần cho tới mốc tối đa 20
          vDMF/ngày.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {previewDays.map((d) => {
            const isReached = d.day <= streakDays;
            const isNext = !checkedInToday && d.day === streakDays + 1;
            return (
              <div
                key={d.day}
                className={`rounded-2xl border p-3.5 text-center transition-all ${
                  isReached
                    ? "bg-emerald-50/80 border-emerald-300 text-emerald-950"
                    : isNext
                    ? "bg-amber-50/70 border-amber-300 text-amber-950 ring-2 ring-amber-400/30"
                    : "bg-slate-50/70 border-slate-200/80 text-slate-700"
                }`}
              >
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Ngày {d.day}
                </div>
                <div className="mt-2 text-base font-extrabold text-emerald-700">
                  +{formatNumber(d.reward)}
                </div>
                <div className="text-[11px] font-semibold text-slate-600">
                  vDMF
                </div>
                <div className="mt-2">
                  {isReached ? (
                    <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">
                      Đã đạt
                    </span>
                  ) : isNext ? (
                    <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white">
                      Tiếp theo
                    </span>
                  ) : (
                    <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-200/70 text-slate-600">
                      Mốc chuỗi
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT 13: DashboardShell
// ============================================================================
interface DashboardShellProps {
  user: UserProfile;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadNotifications: number;
  onClickLogout: () => void;
  children: React.ReactNode;
}

export function DashboardShell({
  user,
  activeTab,
  onSelectTab,
  unreadNotifications,
  onClickLogout,
  children,
}: DashboardShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab);
  const activeTitle = activeNav ? activeNav.label : "Tổng quan";

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex">
      <DashboardSidebar
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        unreadNotifications={unreadNotifications}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 lg:pl-64 min-w-0 flex flex-col">
        <DashboardHeader
          user={user}
          activeTabLabel={activeTitle}
          unreadNotifications={unreadNotifications}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onClickNotifications={() => onSelectTab("notifications")}
          onClickLogout={onClickLogout}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION: DMF NETWORK MEMBER DASHBOARD
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [isSwitchingTab, setIsSwitchingTab] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [campaign, setCampaign] = useState<CampaignData>(CAMPAIGN_DATA);
  const [activities, setActivities] = useState<ActivityItem[]>([]);

  const [analysisVideoUrl, setAnalysisVideoUrl] = useState<string>("");
  const [showAnalysisVideo, setShowAnalysisVideo] = useState<boolean>(false);

  const [transactions, setTransactions] = useState<WalletTransaction[]>(
    []
  );
  const [walletModal, setWalletModal] = useState<"deposit" | "buy_dmf" | null>(
    null
  );
  const [depositAmount, setDepositAmount] = useState<number>(500000);
  const [depositReference, setDepositReference] = useState("");
  const [buyDmfAmount, setBuyDmfAmount] = useState<number>(200);
  const [convertVDMFInput, setConvertVDMFInput] = useState<number>(100);

  const [checkinStreak, setCheckinStreak] = useState<number>(1);
  const [checkedInToday, setCheckedInToday] = useState<boolean>(false);

  const [selectedCategory, setSelectedCategory] =
    useState<StoreCategory>("Tất cả");
  const [storeSearch, setStoreSearch] = useState("");
  const [storeItems, setStoreItems] = useState<StoreRewardItem[]>([]);
  const [detailItem, setDetailItem] = useState<StoreRewardItem | null>(null);

  const [tasks, setTasks] = useState<FullTaskItem[]>([]);
  const [taskFilter, setTaskFilter] = useState<TaskFilterType>("all");

  const [notifications, setNotifications] = useState<NotificationItem[]>(
    []
  );

  const [activeReport, setActiveReport] = useState<FundFinancialReport | null>(
    null
  );

  const [joinedEventIds, setJoinedEventIds] = useState<string[]>([]);
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizRewardClaimed, setQuizRewardClaimed] = useState(false);

  const [stakeAmountInput, setStakeAmountInput] = useState<number>(2000);
  const [stakeDays, setStakeDays] = useState<StakingDurationDays>(30);
  const [stakedADMF, setStakedADMF] = useState<number>(0);
  const [activeStakePositions, setActiveStakePositions] = useState<
    ActiveStakePosition[]
  >([]);
  const [stakingHistory, setStakingHistory] = useState<StakingHistoryEntry[]>([]);

  const [copiedReferral, setCopiedReferral] = useState(false);
  const [referralFriends, setReferralFriends] = useState<ReferralFriend[]>([]);
  const [projectItems, setProjectItems] = useState<ProtocolProject[]>([]);
  const [documents, setDocuments] = useState<Array<{ id: string; title: string; description: string; image?: string; url: string }>>([]);
  const [featureConfig, setFeatureConfig] = useState({ redemptionEnabled: true, conversionEnabled: true, vdmfPerAdmf: 5 });
  const [bankTransfer, setBankTransfer] = useState({ bankBin: "", bankName: "", accountNumber: "", accountName: "", qrUrl: "/assets/dmf-bank-qr.jpg", transferPrefix: "DMF" });
  const [memberTransferCode, setMemberTransferCode] = useState("DMF-MEMBER");

  useEffect(() => {
    api.me().then(({ user: current }) => {
      const identity = current.email || current.phone || "Thành viên mới";
      const initials = identity.replace(/[^a-zA-ZÀ-ỹ0-9]/g, "").slice(0, 2).toUpperCase() || "TV";
      setUser((prev) => ({ ...prev, fullName: identity, greetingName: identity.split(/[.@]/)[0] || "bạn", avatarInitials: initials }));
      setMemberTransferCode(`DMF-${String(current.id).replace(/[^a-zA-Z0-9]/g, "").slice(-8).toUpperCase()}`);
    }).catch(() => {});
  }, []);

  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const pushToast = (
    title: string,
    description?: string,
    variant: "success" | "info" | "warning" = "success"
  ) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  };

  const handleSelectTab = (tab: TabId) => {
    if (tab === activeTab) return;
    setIsSwitchingTab(true);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const timer = setTimeout(() => {
      setIsSwitchingTab(false);
    }, 140);
    return () => clearTimeout(timer);
  };

  useEffect(() => {
    setIsSwitchingTab(false);
  }, []);

  useEffect(() => { api.referral().then(({ referralCode, events }) => { const link = `${window.location.origin}/r/${referralCode}`; const paid = events.filter((event: any) => event.status === "PAID"); setUser(prev => ({ ...prev, referralLinkDisplay: link, invitedCount: events.length, referralIncomeVDMF: paid.reduce((sum: number, event: any) => sum + Number(event.rewardVdmf || 0), 0) })); setReferralFriends(events.map((event: any) => ({ id: event.id, name: event.inviteeUserId || "Thành viên mới", status: event.status === "PAID" ? "Đã ghi nhận" : "Đang đối soát", joinedAt: event.createdAt, reward: `${Number(event.rewardVdmf || 0).toLocaleString("vi-VN")} vDMF` } as ReferralFriend))); }).catch(() => { setUser(prev => ({ ...prev, referralLinkDisplay: prev.referralLinkDisplay || CONFIG.referralBaseUrl })); setReferralFriends([]); }); api.stakingPositions().then(({ positions }) => { setActiveStakePositions(positions.map((p: any) => { const amount = Number(p.amountAdmf); const rate = Number(p.dailyRate); const days = Number(p.lockDays); return { id: p.id, amount, days, dailyRateText: `${rate * 100}%/ngày`, estimatedProfit: amount * (Math.pow(1 + rate, days) - 1), estimatedBalance: amount * Math.pow(1 + rate, days), createdAt: p.startedAt }; })); }).catch(() => {}); }, []);
  useEffect(() => { const match = window.location.pathname.match(/^\/r\/(DMF-[0-9a-f]{16})$/i); if (match) api.recordReferral(match[1]).catch(() => {}); }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.all([api.campaign(), api.wallet()]).then(([campaignResult, walletResult]) => {
      if (cancelled) return;
      const c = campaignResult.campaign;
      setCampaign({ id: c.id, name: c.name, goalVND: Number(c.goalVnd), raisedVND: Number(c.raisedVnd), totalSupplyDMF: Number(c.totalSupplyDmf), soldDMF: Number(c.soldDmf), remainingDMF: Math.max(0, Number(c.totalSupplyDmf) - Number(c.soldDmf)), progressPercent: Math.min(100, Math.round((Number(c.raisedVnd) / Number(c.goalVnd)) * 100)), period: `${c.startDate} — ${c.endDate}`, endDate: c.endDate, status: c.status === "COMPLETED" ? "Đã kết thúc" : "Đang diễn ra", unitPriceVND: Number(c.unitPriceVnd) });
      if (walletResult.wallet) setUser(prev => ({ ...prev, vndBalance: Number(walletResult.wallet!.vndBalance), dmfBalance: Number(walletResult.wallet!.dmfBalance), admfBalance: Number(walletResult.wallet!.admfBalance), vdmfBalance: Number(walletResult.wallet!.vdmfBalance) }));
    }).catch(() => { /* Khi API chưa có DB, giữ giao diện nhưng không tự ghi dữ liệu server */ });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    api.content().then(({ state }) => {
      if (!state) return;
      if (typeof state.videoUrl === "string" && state.videoUrl.trim()) setAnalysisVideoUrl(state.videoUrl);
      if (Array.isArray(state.rewards)) setStoreItems(state.rewards.map((item: any) => ({ id: item.id, name: item.name, category: item.category, costADMF: Number(item.cost ?? item.costAdmf ?? item.cost_admf ?? 0), remaining: Number(item.stock ?? 0), shortDesc: item.description, fullDesc: item.description, image: item.image || item.image_url || null, usageGuide: "Xem hướng dẫn sử dụng sau khi đổi quyền lợi.", conditions: "Áp dụng cho thành viên DMF NETWORK.", validity: "Theo thông tin hiển thị tại thời điểm đổi.", exchangePolicy: "Không hoàn lại sau khi xác nhận đổi.", accentFrom: "#4f46e5", accentTo: "#7c3aed", badgeText: item.category } as StoreRewardItem)));
      if (Array.isArray(state.tasks)) setTasks(state.tasks.map((item: any) => ({ id: item.id, title: item.title, rewardVDMF: Number(item.reward), status: "incomplete", statusLabel: "Chưa hoàn thành", description: "Hoàn thành nhiệm vụ theo hướng dẫn." } as FullTaskItem)));
      if (Array.isArray(state.notices)) setNotifications(state.notices.map((item: any) => ({ id: item.id, title: item.title, description: item.body, time: item.createdAt, read: false, tag: item.audience } as NotificationItem)));
      if (Array.isArray(state.projects)) setProjectItems(state.projects.map((item: any) => ({ id: item.id, name: item.name, url: item.url || null, statusLabel: item.status || "Coming soon", statusVariant: item.status === "Live" ? "active" : item.status === "Đang phát triển" ? "ongoing" : "coming_soon", description: item.description || "", codeBadge: String(item.name || "DA").replace(/[^A-Za-z0-9]/g, "").slice(0, 6).toUpperCase() || "DA", image: item.image || null } as ProtocolProject)));
      if (Array.isArray(state.documents)) setDocuments(state.documents);
      if (state.config) {
        setFeatureConfig((prev) => ({
          ...prev,
          ...state.config,
          redemptionEnabled: state.config.redemptionEnabled !== false && state.config.redemptionEnabled !== "false",
          conversionEnabled: state.config.conversionEnabled !== false && state.config.conversionEnabled !== "false",
          vdmfPerAdmf: Math.max(1, Number(state.config.vdmfPerAdmf) || prev.vdmfPerAdmf),
        }));
        const configuredBank = state.config.bankTransfer || state.config;
        if (configuredBank) setBankTransfer((prev) => ({
          ...prev,
          bankBin: configuredBank.bankBin || configuredBank.bank_bin || prev.bankBin,
          bankName: configuredBank.bankName || configuredBank.bank_name || prev.bankName,
          accountNumber: configuredBank.accountNumber || configuredBank.account_number || prev.accountNumber,
          accountName: configuredBank.accountName || configuredBank.account_name || prev.accountName,
          qrUrl: (configuredBank.qrUrl || configuredBank.qr_url) && !String(configuredBank.qrUrl || configuredBank.qr_url).includes("drive.google.com") ? (configuredBank.qrUrl || configuredBank.qr_url) : prev.qrUrl,
          transferPrefix: configuredBank.transferPrefix || configuredBank.transfer_prefix || prev.transferPrefix,
        }));
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    api.rewards().then(({ items }) => {
      if (!Array.isArray(items)) return;
      setStoreItems(items.map((item: any) => ({ id: item.id, name: item.name, category: item.category, costADMF: Number(item.cost ?? 0), remaining: Number(item.stock ?? 0), shortDesc: item.description, fullDesc: item.description, image: item.image || item.image_url || null, usageGuide: "Xem hướng dẫn sử dụng sau khi đổi quyền lợi.", conditions: "Áp dụng cho thành viên DMF NETWORK.", validity: "Theo thông tin hiển thị tại thời điểm đổi.", exchangePolicy: "Không hoàn lại sau khi xác nhận đổi.", accentFrom: "#4f46e5", accentTo: "#7c3aed", badgeText: item.category } as StoreRewardItem)));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    api.documents().then(({ items }) => {
      if (Array.isArray(items)) setDocuments(items);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    api.projects().then(({ items }) => {
      if (!Array.isArray(items)) return;
      setProjectItems(items.map((item: any) => ({ id: item.id, name: item.name, url: item.url || null, statusLabel: item.status || "PUBLISHED", statusVariant: item.status === "Live" ? "active" : item.status === "Đang phát triển" ? "ongoing" : "coming_soon", description: item.description || "", codeBadge: String(item.name || "DA").replace(/[^A-Za-z0-9]/g, "").slice(0, 6).toUpperCase() || "DA", image: item.image || null } as ProtocolProject)));
    }).catch(() => {});
  }, []);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const nowFormatted = () => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} • ${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}`;
  };

  const conversionPreview = useMemo(
    () => calculateVDMFToADMF(convertVDMFInput, featureConfig.vdmfPerAdmf),
    [convertVDMFInput, featureConfig.vdmfPerAdmf]
  );
  const transferContent = `${bankTransfer.transferPrefix || "DMF"} ${memberTransferCode}`;
  const normalizedQrUrl = bankTransfer.qrUrl.replace(/drive\.google\.com\/file\/d\/([^/]+)\/view.*/i, "https://drive.google.com/thumbnail?id=$1&sz=w1000").replace(/drive\.google\.com\/uc\?export=view&id=([^&]+)/i, "https://drive.google.com/thumbnail?id=$1&sz=w1000");
  const generatedQrUrl = normalizedQrUrl || (bankTransfer.bankBin && bankTransfer.accountNumber
    ? `https://img.vietqr.io/image/${encodeURIComponent(bankTransfer.bankBin)}-${encodeURIComponent(bankTransfer.accountNumber)}-compact2.png?amount=${Math.max(0, depositAmount)}&addInfo=${encodeURIComponent(transferContent)}&accountName=${encodeURIComponent(bankTransfer.accountName || "")}`
    : "");

  const handleConfirmDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositAmount || depositAmount <= 0) {
      pushToast("Vui lòng nhập số tiền hợp lệ", undefined, "warning");
      return;
    }
    api.createDepositRequest(depositAmount, transferContent).then(() => { pushToast("Đã gửi yêu cầu nạp tiền", "Admin sẽ kiểm tra và duyệt thủ công trước khi cộng số dư."); setWalletModal(null); }).catch((error) => { pushToast("Không gửi được yêu cầu nạp", error instanceof Error ? error.message : "Vui lòng thử lại.", "warning"); });
  };

  const handleConfirmBuyDMF = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyDmfAmount || buyDmfAmount <= 0) {
      pushToast("Vui lòng nhập số lượng DMF hợp lệ", undefined, "warning");
      return;
    }
    if (!campaign.id) { pushToast("Chưa tải được chiến dịch", "Hãy kiểm tra kết nối backend rồi thử lại.", "warning"); return; }
    if (campaign.status === "Đã kết thúc" || buyDmfAmount > campaign.remainingDMF) {
      pushToast("Chiến dịch đã đủ nguồn cung", `Chỉ còn ${formatDMF(campaign.remainingDMF)} có thể mua.`, "warning");
      return;
    }
    api.buyDmf(campaign.id, buyDmfAmount).then(async ({ transaction }) => { const walletResult = await api.wallet(); const costVND = Number(transaction.amountVnd); setUser(prev => ({ ...prev, vndBalance: Number(walletResult.wallet?.vndBalance ?? prev.vndBalance - costVND), dmfBalance: Number(walletResult.wallet?.dmfBalance ?? prev.dmfBalance + buyDmfAmount) })); setTransactions(prev => [{ id: transaction.id, title: `Mua ${formatDMF(buyDmfAmount)}`, amountText: `-${formatVND(costVND)}`, date: nowFormatted(), category: "buy_dmf" }, ...prev]); const refreshed = await api.campaign(); const c = refreshed.campaign; setCampaign(prev => ({ ...prev, id: c.id, raisedVND: Number(c.raisedVnd), soldDMF: Number(c.soldDmf), remainingDMF: Math.max(0, Number(c.totalSupplyDmf) - Number(c.soldDmf)), progressPercent: Math.min(100, Math.round((Number(c.raisedVnd) / Number(c.goalVnd)) * 100)), status: c.status === "COMPLETED" ? "Đã kết thúc" : "Đang diễn ra" })); pushToast("Mua DMF thành công", `Đã nhận ${formatDMF(buyDmfAmount)}.`); setWalletModal(null); }).catch(error => { pushToast("Mua DMF thất bại", error instanceof Error ? error.message : "Không thể kết nối máy chủ.", "warning"); });
  };

  const handleConvertVDMFToADMF = (e: React.FormEvent) => {
    e.preventDefault();
    const { validVDMF, admfReceived } = conversionPreview;
    if (admfReceived <= 0 || validVDMF <= 0) {
      pushToast(
        `Số vDMF quy đổi tối thiểu là ${featureConfig.vdmfPerAdmf} vDMF`,
        `Tỷ lệ quy đổi: ${featureConfig.vdmfPerAdmf} vDMF = 1 aDMF.`,
        "warning"
      );
      return;
    }
    if (validVDMF > user.vdmfBalance) {
      pushToast(
        "Số dư vDMF không đủ",
        `Bạn cần ${formatVDMF(validVDMF)} để quy đổi ${formatADMF(admfReceived)}.`,
        "warning"
      );
      return;
    }

    if (!featureConfig.conversionEnabled) { pushToast("Đang tạm khóa quy đổi", "Admin hiện chưa mở chức năng quy đổi.", "warning"); return; }
    api.convertVdmf(validVDMF).then(({ validVdmf, admfReceived: received, ratio }) => {
      setUser((prev) => ({ ...prev, vdmfBalance: prev.vdmfBalance - validVdmf, admfBalance: prev.admfBalance + received }));
      setTransactions((prev) => [{ id: `tx-${Date.now()}`, title: `Quy đổi ${formatVDMF(validVdmf)} → ${formatADMF(received)}`, amountText: `-${formatVDMF(validVdmf)} / +${formatADMF(received)}`, date: nowFormatted(), category: "convert" }, ...prev]);
      pushToast("Quy đổi vDMF sang aDMF thành công", `Đã trừ ${formatVDMF(validVdmf)} và cộng +${formatADMF(received)}.`);
    }).catch((error) => { pushToast("Không thể quy đổi", error instanceof Error ? error.message : "Vui lòng thử lại.", "warning"); });

  };

  const handleClaimCheckin = () => {
    if (checkedInToday) return;
    api.claimCheckin().then(({ rewardVdmf: reward, streak }) => { setCheckedInToday(true); setCheckinStreak(streak);
    setUser((prev) => ({
      ...prev,
      vdmfBalance: prev.vdmfBalance + reward,
    }));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: `Check-in chuỗi ngày #${checkinStreak}`,
        amountText: `+${formatVDMF(reward)}`,
        date: nowFormatted(),
        category: "checkin",
      },
      ...prev,
    ]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: `Check-in ngày #${checkinStreak} nhận +${formatVDMF(reward)}`,
        time: "Vừa xong",
        type: "reward",
      },
      ...prev,
    ]);
    pushToast(
      `Check-in thành công (+${formatVDMF(reward)})`,
      `Chuỗi liên tiếp hiện tại: ${streak} ngày.`
    ); }).catch(error => pushToast("Check-in chưa thực hiện được", error instanceof Error ? error.message : "Vui lòng thử lại.", "warning"));
  };

  const handleSimulateNextDay = () => {
    pushToast("Chuỗi check-in cập nhật theo ngày thật", "Không thể tự mô phỏng sang ngày kế tiếp.", "info");
  };

  const handleRedeemStoreItem = (targetItem: StoreRewardItem) => {
    if (!featureConfig.redemptionEnabled) {
      pushToast("Đang tạm khóa đổi quà", "Admin hiện chưa mở chức năng đổi quà.", "warning");
      return;
    }
    if (targetItem.remaining <= 0) {
      pushToast("Quyền lợi đã hết số lượng", undefined, "warning");
      return;
    }
    if (user.admfBalance < targetItem.costADMF) {
      pushToast(
        "Không đủ điểm aDMF",
        `Cần ${formatADMF(targetItem.costADMF)} để đổi ${targetItem.name}.`,
        "warning"
      );
      return;
    }

    api.redeemReward(targetItem.id).then(async () => { const walletResult = await api.wallet(); setUser((prev) => ({ ...prev, admfBalance: Number(walletResult.wallet?.admfBalance ?? prev.admfBalance - targetItem.costADMF) }));

    setStoreItems((prev) =>
      prev.map((it) =>
        it.id === targetItem.id
          ? { ...it, remaining: Math.max(0, it.remaining - 1) }
          : it
      )
    );

    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: `Đổi ${targetItem.name}`,
        amountText: `-${formatADMF(targetItem.costADMF)}`,
        date: nowFormatted(),
        category: "redeem",
      },
      ...prev,
    ]);

    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: `Đổi ${targetItem.name} với giá ${formatADMF(targetItem.costADMF)}`,
        time: "Vừa xong",
        type: "redeem",
      },
      ...prev,
    ]);

    pushToast(
      "Đổi quyền lợi thành công",
      `Bạn đã đổi "${targetItem.name}" (-${formatADMF(targetItem.costADMF)}).`
    );
    setDetailItem(null); }).catch(error => pushToast("Đổi quyền lợi thất bại", error instanceof Error ? error.message : "Vui lòng thử lại.", "warning"));
  };

  const handleSubmitTaskAction = (taskId: string) => {
    api.claimTask(taskId).then(async ({ status, reward, rewardUnit }) => { const walletResult = await api.wallet(); setUser(prev => ({ ...prev, admfBalance: Number(walletResult.wallet?.admfBalance ?? prev.admfBalance), vdmfBalance: Number(walletResult.wallet?.vdmfBalance ?? prev.vdmfBalance) })); setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        if (t.status === "incomplete") {
          pushToast(
            "Đã nộp xác nhận nhiệm vụ",
            `"${t.title}" đang chờ duyệt (+${formatVDMF(t.rewardVDMF)}).`,
            "info"
          );
          return {
            ...t,
            status: status === "PENDING" ? "pending_review" : "completed",
            statusLabel: status === "PENDING" ? "chờ duyệt" : "đã hoàn thành",
          };
        }
        return t;
      })
    ); pushToast(status === "PENDING" ? "Đã gửi nhiệm vụ chờ duyệt" : "Nhiệm vụ hoàn tất", `Phần thưởng: ${reward} ${rewardUnit}.`); }).catch(error => pushToast("Không thể gửi nhiệm vụ", error instanceof Error ? error.message : "Vui lòng thử lại.", "warning"));
  };

  const handleCompletePendingTask = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target || target.status === "completed") return;

    pushToast("Nhiệm vụ đang chờ xử lý", "Phần thưởng chỉ được cộng bởi backend theo trạng thái duyệt.", "info");
    return;
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: `Nhiệm vụ: ${target.title}`,
        amountText: `+${formatVDMF(target.rewardVDMF)}`,
        date: nowFormatted(),
        category: "task",
      },
      ...prev,
    ]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: `Nhận +${formatVDMF(target.rewardVDMF)} từ nhiệm vụ ${target.title}`,
        time: "Vừa xong",
        type: "reward",
      },
      ...prev,
    ]);
    pushToast(
      "Nhiệm vụ hoàn tất",
      `Đã cộng +${formatVDMF(target.rewardVDMF)} vào số dư vDMF.`
    );
  };

  const handleMarkOneRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    pushToast("Đã đánh dấu tất cả thông báo là đã đọc");
  };

  const handleDownloadReport = (report: FundFinancialReport) => {
    try {
      const content = [
        `DMF NETWORK — ${report.title.toUpperCase()}`,
        `Kỳ báo cáo: ${report.period}`,
        `Đã trích lập: ${report.inflowText}`,
        `Đã hỗ trợ quyền lợi: ${report.supportText}`,
        `Số thành viên hỗ trợ: ${report.membersSupported}`,
        `Nội dung: ${report.summary}`,
        `Ghi chú: Dữ liệu minh họa phục vụ giao diện thành viên.`,
      ].join("\n");

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = report.fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      pushToast(
        "Đã tải báo cáo giả lập",
        `Tệp ${report.fileName} đã được tạo và tải xuống.`
      );
    } catch {
      pushToast("Không thể tải tệp trên trình duyệt này", undefined, "warning");
    }
  };

  const handleStakeSubmit = () => {
    if (stakeAmountInput <= 0 || stakeAmountInput > user.admfBalance) {
      pushToast("Số lượng aDMF không hợp lệ", undefined, "warning");
      return;
    }

    const res = calculateSimulatedStaking(stakeAmountInput, stakeDays, 0.002);
    const newPos: ActiveStakePosition = {
      id: `stk-${Date.now()}`,
      amount: res.amount,
      days: res.days,
      dailyRateText: "0,2%/ngày",
      estimatedProfit: res.estimatedProfit,
      estimatedBalance: res.estimatedBalance,
      createdAt: nowFormatted(),
    };

    api.stake(res.amount, res.days).then(async () => { const walletResult = await api.wallet(); setUser((prev) => ({ ...prev, admfBalance: Number(walletResult.wallet?.admfBalance ?? prev.admfBalance - res.amount) }));
    setStakedADMF((prev) => prev + res.amount);
    setActiveStakePositions((prev) => [newPos, ...prev]);
    setStakingHistory((prev) => [
      {
        id: `sh-${Date.now()}`,
        action: "Stake aDMF",
        amountText: formatADMF(res.amount),
        durationText: `Khóa ${res.days} ngày`,
        date: nowFormatted(),
        note: `Dự kiến +${formatADMF(res.estimatedProfit)} → ${formatADMF(
          res.estimatedBalance
        )} (chờ settlement khi đáo hạn)`,
      },
      ...prev,
    ]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        title: `Stake ${formatADMF(res.amount)} trong ${res.days} ngày`,
        time: "Vừa xong",
        type: "info",
      },
      ...prev,
    ]);

    pushToast(
      "Đã tạo gói Stake",
      `${formatADMF(res.amount)} • Khóa ${res.days} ngày • Dự kiến ${formatADMF(
        res.estimatedBalance
      )}.`
    ); }).catch(error => pushToast("Stake thất bại", error instanceof Error ? error.message : "Vui lòng thử lại.", "warning"));
  };

  const handleCopyReferral = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(user.referralLinkDisplay).catch(() => {});
    }
    setCopiedReferral(true);
    pushToast("Đã sao chép link giới thiệu", user.referralLinkDisplay);
    setTimeout(() => setCopiedReferral(false), 2000);
  };

  const handleShareSocial = (platform: "facebook" | "telegram" | "zalo") => {
    const referralUrl = user.referralLinkDisplay || CONFIG.referralBaseUrl;
    const encodedUrl = encodeURIComponent(referralUrl);
    let shareUrl = "";
    if (platform === "facebook") {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodeURIComponent(
        CONFIG.socialShare.facebookQuote
      )}`;
    } else if (platform === "telegram") {
      shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(
        CONFIG.socialShare.telegramText
      )}`;
    } else {
      shareUrl = `https://zalo.me/share?url=${encodedUrl}&title=${encodeURIComponent(
        CONFIG.socialShare.zaloText
      )}`;
    }
    const popup = window.open(shareUrl, "_blank", "noopener,noreferrer");
    if (!popup) window.location.assign(shareUrl);
    pushToast(`Đang mở chia sẻ qua ${platform.toUpperCase()}`, undefined, "info");
  };

  const quizScore = useMemo(() => {
    return PROTOCOL_QUIZ_QUESTIONS.reduce((acc, q) => {
      return acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);
  }, [quizAnswers]);

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    const passedAll = quizScore === PROTOCOL_QUIZ_QUESTIONS.length;
    if (passedAll && !quizRewardClaimed) {
      setQuizRewardClaimed(true);
      setUser((prev) => ({
        ...prev,
        vdmfBalance: prev.vdmfBalance + 200,
      }));
      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          title: "Nhận +200 vDMF từ sự kiện Tìm hiểu 601 Protocol",
          time: "Vừa xong",
          type: "reward",
        },
        ...prev,
      ]);
      pushToast(
        "Hoàn thành xuất sắc Quiz 601 Protocol!",
        "Bạn nhận được +200 vDMF thưởng sự kiện."
      );
    } else if (!passedAll) {
      pushToast(
        `Bạn trả lời đúng ${quizScore}/${PROTOCOL_QUIZ_QUESTIONS.length} câu`,
        "Trả lời đúng cả 3 câu để nhận +200 vDMF.",
        "info"
      );
    }
  };

  const filteredStoreItems = useMemo(() => {
    return storeItems.filter((item) => {
      const matchCat =
        selectedCategory === "Tất cả" || item.category === selectedCategory;
      const q = storeSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [storeItems, selectedCategory, storeSearch]);

  const filteredTasks = useMemo(() => {
    switch (taskFilter) {
      case "incomplete":
        return tasks.filter((t) => t.status === "incomplete");
      case "in_progress_pending":
        return tasks.filter(
          (t) => t.status === "in_progress" || t.status === "pending_review"
        );
      case "completed":
        return tasks.filter((t) => t.status === "completed");
      default:
        return tasks;
    }
  }, [tasks, taskFilter]);

  const renderTabContent = () => {
    if (isSwitchingTab) {
      return (
        <div className="space-y-4 animate-pulse">
          <div className="h-24 rounded-2xl bg-slate-200/70" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="h-28 rounded-2xl bg-slate-200/70" />
            <div className="h-28 rounded-2xl bg-slate-200/70" />
            <div className="h-28 rounded-2xl bg-slate-200/70" />
            <div className="h-28 rounded-2xl bg-slate-200/70" />
          </div>
          <div className="h-64 rounded-2xl bg-slate-200/70" />
        </div>
      );
    }

    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-6">
            <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-900 text-white p-5 sm:p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-emerald-200 mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    {user.tier} • {campaign.name}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold">
                    Xin chào, {user.greetingName}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300">
                    Theo dõi số dư DMF, aDMF, vDMF, VNĐ, tiến độ chiến dịch
                    120.000.000 VNĐ, phân bổ ngân sách, nhiệm vụ tuần và hoạt
                    động mới.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSelectTab("checkin")}
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors"
                  >
                    Check-in vDMF
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectTab("store")}
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors"
                  >
                    Đổi quyền lợi
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                label="Số dư DMF"
                value={formatDMF(user.dmfBalance)}
                icon={<Coins className="w-5 h-5" />}
              />
              <StatCard
                label="Số dư aDMF"
                value={formatADMF(user.admfBalance)}
                icon={<Sparkles className="w-5 h-5" />}
                accentClass="bg-indigo-50 text-indigo-700 border-indigo-200/60"
              />
              <StatCard
                label="Số dư vDMF"
                value={formatVDMF(user.vdmfBalance)}
                icon={<Award className="w-5 h-5" />}
                accentClass="bg-purple-50 text-purple-700 border-purple-200/60"
              />
              <StatCard
                label="Số dư VNĐ"
                value={formatVND(user.vndBalance)}
                icon={<Wallet className="w-5 h-5" />}
                accentClass="bg-teal-50 text-teal-700 border-teal-200/60"
              />
            </div>

            <CampaignProgress
              campaign={campaign}
              onQuickBuyDMF={() => {
                handleSelectTab("wallet");
                setWalletModal("buy_dmf");
              }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-slate-900">
                    Hoạt động gần đây
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleSelectTab("wallet")}
                    className="text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    Xem ví
                  </button>
                </div>

                <div className="space-y-3">
                  {activities.map((act) => (
                    <div
                      key={act.id}
                      className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/70 flex items-start justify-between gap-3"
                    >
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-medium text-slate-800">
                          {act.title}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {act.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-slate-900">
                    Nhiệm vụ tuần này
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleSelectTab("tasks")}
                    className="text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    Tất cả nhiệm vụ
                  </button>
                </div>

                <div className="space-y-3">
                  {tasks.slice(0, 4).map((task) => {
                    const wk = { id: task.id, title: task.title, status: task.status === "completed" ? "completed" as const : "incomplete" as const, statusLabel: task.statusLabel, rewardVDMF: task.rewardVDMF };
                    const done = wk.status === "completed";
                    return (
                      <div
                        key={wk.id}
                        className="p-3.5 rounded-xl border border-slate-200/70 bg-white flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {done ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <CircleDashed className="w-5 h-5 text-slate-400 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                              {wk.title}
                            </p>
                            <span
                              className={`inline-block mt-0.5 text-[11px] font-medium ${
                                done ? "text-emerald-700" : "text-amber-700"
                              }`}
                            >
                              {wk.statusLabel}
                            </span>
                          </div>
                        </div>

                        <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-xs font-bold shrink-0">
                          +{formatVDMF(wk.rewardVDMF)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );

      case "wallet":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                label="VNĐ"
                value={formatVND(user.vndBalance)}
                icon={<Wallet className="w-5 h-5" />}
                accentClass="bg-teal-50 text-teal-700 border-teal-200/60"
              />
              <StatCard
                label="DMF"
                value={formatDMF(user.dmfBalance)}
                icon={<Coins className="w-5 h-5" />}
              />
              <StatCard
                label="aDMF"
                value={formatADMF(user.admfBalance)}
                icon={<Sparkles className="w-5 h-5" />}
                accentClass="bg-indigo-50 text-indigo-700 border-indigo-200/60"
              />
              <StatCard
                label="vDMF"
                value={formatVDMF(user.vdmfBalance)}
                icon={<Award className="w-5 h-5" />}
                accentClass="bg-amber-50 text-amber-700 border-amber-200/60"
              />
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Thao tác ví
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Số dư và mua DMF được xử lý qua backend. Nạp tiền cần Admin đối soát thủ công.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.location.assign("/deposit")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-2xs"
                >
                  <ArrowDownLeft className="w-4 h-4" />
                  <span>Nạp tiền</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWalletModal("buy_dmf")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-2xs"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  <span>Mua DMF</span>
                </button>
                <a
                  href="#wallet-history"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("wallet-history")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Xem lịch sử giao dịch</span>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/70 flex items-center justify-center shrink-0">
                  <ArrowRightLeft className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Quy đổi vDMF sang aDMF (Tỷ lệ {featureConfig.vdmfPerAdmf} vDMF = 1 aDMF)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Số dư khả dụng: <strong>{formatVDMF(user.vdmfBalance)}</strong>{" "}
                    • Mỗi {featureConfig.vdmfPerAdmf} vDMF quy đổi được 1 aDMF.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleConvertVDMFToADMF}
                className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end"
              >
                <div className="lg:col-span-5">
                  <label
                    htmlFor="convert-vdmf-input"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nhập số vDMF muốn quy đổi
                  </label>
                  <input
                    id="convert-vdmf-input"
                    type="number"
                    min={featureConfig.vdmfPerAdmf}
                    step={featureConfig.vdmfPerAdmf}
                    max={user.vdmfBalance}
                    value={convertVDMFInput || ""}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setConvertVDMFInput(
                        Number.isNaN(val) ? 0 : Math.max(0, val)
                      );
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[featureConfig.vdmfPerAdmf * 5, featureConfig.vdmfPerAdmf * 10, featureConfig.vdmfPerAdmf * 20, featureConfig.vdmfPerAdmf * 50].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setConvertVDMFInput(preset)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-800 transition-colors"
                      >
                        {formatVDMF(preset)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">vDMF sẽ trừ:</span>
                    <strong className="text-slate-900">
                      {formatVDMF(conversionPreview.validVDMF)}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">aDMF nhận được:</span>
                    <strong className="text-emerald-700">
                      +{formatADMF(conversionPreview.admfReceived)}
                    </strong>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <button
                    type="submit"
                    disabled={
                      conversionPreview.admfReceived <= 0 ||
                      conversionPreview.validVDMF > user.vdmfBalance
                    }
                    className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                      conversionPreview.admfReceived > 0 &&
                      conversionPreview.validVDMF <= user.vdmfBalance
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    Quy đổi sang aDMF
                  </button>
                </div>
              </form>
            </div>

            <div
              id="wallet-history"
              className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs"
            >
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
                Lịch sử giao dịch
              </h3>
              <div className="divide-y divide-slate-100">
                {transactions.map((tx) => {
                  const isPositive = tx.amountText.startsWith("+");
                  return (
                    <div
                      key={tx.id}
                      className="py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {tx.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{tx.date}</p>
                      </div>
                      <span
                        className={`text-sm font-bold shrink-0 ${
                          isPositive ? "text-emerald-700" : "text-indigo-700"
                        }`}
                      >
                        {tx.amountText}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case "store":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Cửa hàng quyền lợi thành viên
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Sử dụng điểm{" "}
                    <strong className="text-emerald-700">
                      {formatADMF(user.admfBalance)}
                    </strong>{" "}
                    để đổi quyền lợi.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={storeSearch}
                    onChange={(e) => setStoreSearch(e.target.value)}
                    placeholder="Tìm quyền lợi..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1" />
                {STORE_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                        active
                          ? "bg-emerald-600 text-white shadow-2xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredStoreItems.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                <ShoppingBag className="w-9 h-9 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">
                  Không tìm thấy quyền lợi phù hợp
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredStoreItems.map((item) => (
                  <StoreCard
                    key={item.id}
                    item={item}
                    userADMF={user.admfBalance}
                    onViewDetail={(it) => setDetailItem(it)}
                    onQuickRedeem={(it) => handleRedeemStoreItem(it)}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case "tasks":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Danh sách nhiệm vụ thành viên
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Hoàn thành nhiệm vụ để nhận thưởng{" "}
                    <strong className="text-emerald-700">vDMF</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { key: "all", label: "Tất cả" },
                      { key: "incomplete", label: "Chưa hoàn thành" },
                      {
                        key: "in_progress_pending",
                        label: "Đang thực hiện / Chờ duyệt",
                      },
                      { key: "completed", label: "Đã hoàn thành" },
                    ] as { key: TaskFilterType; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setTaskFilter(f.key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                        taskFilter === f.key
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                <CheckSquare className="w-9 h-9 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">
                  Không có nhiệm vụ nào trong bộ lọc này
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTasks.map((task) => {
                  const badgeClass =
                    task.status === "completed"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : task.status === "in_progress"
                      ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                      : task.status === "pending_review"
                      ? "bg-amber-50 text-amber-800 border-amber-200"
                      : "bg-slate-100 text-slate-600 border-slate-200";

                  return (
                    <div
                      key={task.id}
                      className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeClass}`}
                          >
                            {task.statusLabel}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
                            +{formatVDMF(task.rewardVDMF)}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-slate-900">
                          {task.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {task.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                        {task.status === "completed" && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="w-4 h-4" />
                            Đã nhận thưởng
                          </span>
                        )}

                        {task.status === "incomplete" && (
                          <button
                            type="button"
                            onClick={() => handleSubmitTaskAction(task.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                          >
                            <PlayCircle className="w-3.5 h-3.5" />
                            <span>Thực hiện & nộp duyệt</span>
                          </button>
                        )}

                        {task.status === "pending_review" && (
                          <button
                            type="button"
                            onClick={() => handleCompletePendingTask(task.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-600 text-white hover:bg-amber-700 transition-colors"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Đang chờ Admin duyệt</span>
                          </button>
                        )}

                        {task.status === "in_progress" && (
                          <button
                            type="button"
                            onClick={() => handleSelectTab("referral")}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            <span>Mời bạn ngay</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );

      case "checkin":
        return (
          <CheckinTab
            vdmfBalance={user.vdmfBalance}
            streakDays={checkinStreak}
            checkedInToday={checkedInToday}
            onClaimCheckin={handleClaimCheckin}
          />
        );

      case "notifications":
        return (
          <NotificationList
            notifications={notifications}
            onMarkOneRead={handleMarkOneRead}
            onMarkAllRead={handleMarkAllRead}
          />
        );

      case "protocol":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
              <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
                Kho Dự Án
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Các dự án trong hệ sinh thái
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Đây là những hệ sinh thái mà mình dự kiến sẽ triển khai trong tương lai theo mô hình: Cộng đồng bình chọn - Cộng đồng đầu tư - Cộng đồng quản trị.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectItems.map((proj: ProtocolProject) => (
                <ProtocolProjectCard
                  key={proj.id}
                  project={proj}
                  onComingSoonNotify={(name) =>
                    pushToast(
                      `${name} — Coming soon`,
                      "Phân hệ đang trong quá trình hoàn thiện và sẽ mở thông báo khi ra mắt.",
                      "info"
                    )
                  }
                />
              ))}
              {projectItems.length === 0 && <div className="md:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">Chưa có dự án được công bố. Admin có thể thêm dự án trong tab `content` của Google Sheet.</div>}
            </div>
          </div>
        );

      case "documents":
        return (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-6">
              <span className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">Tài liệu dự án</span>
              <h2 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">Tài liệu DMF NETWORK</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">Tổng hợp tài liệu do Admin công bố để thành viên theo dõi và tải về.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {documents.map((document) => (
                <div key={document.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
                  {document.image && <img src={document.image} alt={document.title} className="mb-4 h-40 w-full rounded-xl border border-slate-100 bg-slate-50 object-contain" loading="lazy" />}
                  <div className="flex items-start gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><FileText className="h-5 w-5" /></div><div className="min-w-0"><h3 className="font-bold text-slate-900">{document.title}</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">{document.description}</p></div></div>
                  {document.url && <a href={document.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700">Mở tài liệu <ExternalLink className="h-3.5 w-3.5" /></a>}
                </div>
              ))}
              {documents.length === 0 && <div className="md:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">Chưa có tài liệu. Admin có thể thêm trong tab `documents` hoặc `content` với section `document` của Google Sheet.</div>}
            </div>
          </div>
        );

      case "fund":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Quỹ cộng đồng DMF NETWORK
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {""}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard
                label="Số dư quỹ"
                value={formatVND(0)}
                icon={<Wallet className="w-5 h-5" />}
              />
              <StatCard
                label="Trích lập kỳ hiện tại"
                value={"Chưa có dữ liệu"}
                icon={<Calendar className="w-5 h-5" />}
                accentClass="bg-indigo-50 text-indigo-700 border-indigo-200/60"
              />
              <StatCard
                label="Tổng đã hỗ trợ"
                value={formatVND(0)}
                icon={<HeartHandshake className="w-5 h-5" />}
                accentClass="bg-teal-50 text-teal-700 border-teal-200/60"
              />
              <StatCard
                label="Số thành viên được hỗ trợ"
                value={formatNumber(0)}
                icon={<Users className="w-5 h-5" />}
                accentClass="bg-amber-50 text-amber-700 border-amber-200/60"
              />
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                Biểu đồ thu / chi Quỹ cộng đồng theo tháng
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Đơn vị: VNĐ (Trích lập hàng tháng và hỗ trợ đổi quyền lợi cho
                thành viên)
              </p>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[]}
                    margin={{ top: 8, right: 16, left: 8, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#475569", fontSize: 12 }}
                    />
                    <YAxis
                      tick={{ fill: "#475569", fontSize: 12 }}
                      tickFormatter={(v) =>
                        `${Math.round(Number(v) / 1000000)}tr`
                      }
                    />
                    <Tooltip
                      formatter={(value: unknown, name: unknown) => [
                        formatVND(Number(value) || 0),
                        name === "inflow" ? "Trích lập" : "Hỗ trợ thành viên",
                      ]}
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#E2E8F0",
                        fontSize: "12px",
                      }}
                    />
                    <Legend
                      formatter={(value) =>
                        value === "inflow"
                          ? "Trích lập hàng tháng"
                          : "Hỗ trợ thành viên"
                      }
                    />
                    <Bar
                      dataKey="inflow"
                      fill="#059669"
                      radius={[6, 6, 0, 0]}
                      name="inflow"
                    />
                    <Bar
                      dataKey="outflow"
                      fill="#4F46E5"
                      radius={[6, 6, 0, 0]}
                      name="outflow"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
                <h3 className="text-base font-bold text-slate-900 mb-4">
                  Lịch sử hoạt động quỹ
                </h3>
                <div className="space-y-3">
                  {[].map((log: FundActivityLog) => (
                    <div
                      key={log.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-slate-800">
                          {log.description}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {log.date}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-bold shrink-0 ${
                          log.type === "inflow"
                            ? "text-emerald-700"
                            : "text-indigo-700"
                        }`}
                      >
                        {log.amountText}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3.5">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs">
                  <h3 className="text-base font-bold text-slate-900">
                    Báo cáo tài chính quỹ
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Xem chi tiết hoặc tải báo cáo tổng hợp theo từng tháng.
                  </p>
                </div>

                {[].map((rep: FundFinancialReport) => (
                  <FundReportCard
                    key={rep.id}
                    report={rep}
                    onViewReport={(r) => setActiveReport(r)}
                    onDownloadReport={(r) => handleDownloadReport(r)}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case "events":
        return (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <Calendar className="mx-auto h-8 w-8 text-slate-300" />
            <h2 className="mt-3 text-base font-bold text-slate-800">Chưa có sự kiện</h2>
            <p className="mt-1 text-sm text-slate-500">Sự kiện sẽ được hiển thị tại đây khi Admin công bố.</p>
          </div>
        );
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EventCard
              title="Đua top mời bạn"
              statusText="Đang diễn ra"
              timeText="Còn 5 ngày"
              rewardText="Thưởng tối đa 5.000 vDMF"
              description="Mời thêm nhiều bạn bè kích hoạt tài khoản thành công để bứt phá trên bảng xếp hạng đua top."
              footerActions={
                <button
                  type="button"
                  onClick={() => handleSelectTab("referral")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Lấy link mời bạn</span>
                </button>
              }
            >
              <div className="rounded-xl border border-slate-200/80 overflow-hidden">
                <div className="bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 flex items-center justify-between">
                  <span>Bảng xếp hạng Top 5</span>
                  <span>Thưởng</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {[].map((entry: LeaderboardEntry) => (
                    <div
                      key={entry.rank}
                      className="px-3.5 py-2.5 text-xs sm:text-sm flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                            entry.rank === 1
                              ? "bg-amber-100 text-amber-800"
                              : entry.rank === 2
                              ? "bg-slate-200 text-slate-800"
                              : entry.rank === 3
                              ? "bg-orange-100 text-orange-800"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          #{entry.rank}
                        </span>
                        <span className="font-semibold text-slate-800 truncate">
                          {entry.name}
                        </span>
                        <span className="text-xs text-slate-400">
                          ({entry.invitedCount} lượt)
                        </span>
                      </div>
                      <span className="font-bold text-emerald-700 shrink-0">
                        {entry.estimatedReward}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-emerald-50 border-t border-emerald-200/80 px-3.5 py-2.5 text-xs sm:text-sm flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-xs font-bold shrink-0">
                      Hạng #{user.leaderboardRank}
                    </span>
                    <span className="font-bold text-emerald-950 truncate">
                      {user.fullName} (Bạn)
                    </span>
                    <span className="text-xs text-emerald-800">
                      • {user.leaderboardInvitedCount} lượt mời
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-800 shrink-0">
                    Đang bám đuổi
                  </span>
                </div>
              </div>
            </EventCard>

            <EventCard
              title="Tìm hiểu 601 Protocol"
              statusText="Luôn mở"
              timeText="Không giới hạn thời gian"
              rewardText="Thưởng 200 vDMF"
              description="Đọc tài liệu giới thiệu hệ sinh thái 601 Protocol và hoàn thành bài quiz ngắn để nhận thưởng 200 vDMF."
              footerActions={
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (!joinedEventIds.includes("ev-601")) {
                        setJoinedEventIds((prev) => [...prev, "ev-601"]);
                      }
                      pushToast(
                        "Đã tham gia sự kiện Tìm hiểu 601 Protocol",
                        "Hãy xem tài liệu và làm quiz để nhận +200 vDMF."
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {joinedEventIds.includes("ev-601")
                        ? "Đã tham gia"
                        : "Tham gia"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDocModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Xem tài liệu</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizSubmitted(false);
                      setQuizModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Làm quiz</span>
                  </button>
                </>
              }
            >
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 space-y-2 text-xs sm:text-sm text-slate-600">
                <p className="font-semibold text-slate-800">
                  Cách nhận thưởng 200 vDMF:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
                  <li>Xem nhanh tài liệu tổng quan 601 Protocol & DMF NETWORK.</li>
                  <li>Hoàn thành bộ câu hỏi trắc nghiệm (3 câu).</li>
                  <li>
                    Trạng thái thưởng hiện tại:{" "}
                    <strong className="text-emerald-700">
                      {quizRewardClaimed ? "Đã nhận +200 vDMF" : "Chưa nhận thưởng"}
                    </strong>
                    .
                  </li>
                </ul>
              </div>
            </EventCard>
          </div>
        );

      case "staking":
        return (
          <StakingCalculator
            availableADMF={user.admfBalance}
            stakedADMF={stakedADMF}
            amountInput={stakeAmountInput}
            onChangeAmount={setStakeAmountInput}
            days={stakeDays}
            onChangeDays={setStakeDays}
            onStakeSubmit={handleStakeSubmit}
            activePositions={activeStakePositions}
            history={stakingHistory}
          />
        );

      case "referral":
        return (
          <ReferralStats
            user={user}
            friends={referralFriends}
            onCopyLink={handleCopyReferral}
            onShareSocial={handleShareSocial}
            copied={copiedReferral}
          />
        );
    }
  };

  return (
    <div className="font-sans antialiased">
      <DashboardShell
        user={user}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        unreadNotifications={unreadNotificationsCount}
        onClickLogout={() => setLogoutModalOpen(true)}
      >
        {renderTabContent()}
      </DashboardShell>

      {walletModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                {walletModal === "deposit"
                  ? "Tạo yêu cầu nạp tiền"
                  : "Mua DMF theo chiến dịch"}
              </h3>
              <button
                type="button"
                onClick={() => setWalletModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {walletModal === "deposit" ? (
              <form onSubmit={handleConfirmDeposit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Số tiền nạp (VNĐ)
                  </label>
                  <input
                    type="number"
                    min={10000}
                    step={10000}
                    value={depositAmount || ""}
                    onChange={(e) =>
                      setDepositAmount(Number(e.target.value) || 0)
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:border-emerald-600 focus:outline-none"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[250000, 500000, 1000000, 2000000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setDepositAmount(amt)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700"
                      >
                        +{formatVND(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                  {generatedQrUrl ? <img src={generatedQrUrl} alt="QR chuyển khoản DMF NETWORK" className="h-56 w-56 rounded-xl border border-white bg-white object-contain" /> : <div className="flex h-56 w-56 items-center justify-center rounded-xl border border-dashed border-emerald-300 bg-white px-4 text-center text-xs text-emerald-700">Admin chưa cấu hình mã QR chuyển khoản</div>}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setWalletModal(null)}
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    Gửi yêu cầu nạp
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleConfirmBuyDMF} className="mt-4 space-y-4">
                <div className="text-xs text-slate-600 flex items-center justify-between bg-slate-50 px-3.5 py-2.5 rounded-xl">
                  <span>Số dư VNĐ hiện tại:</span>
                  <strong className="text-slate-900">
                    {formatVND(user.vndBalance)}
                  </strong>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Số lượng DMF
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={campaign.remainingDMF}
                    value={buyDmfAmount || ""}
                    onChange={(e) =>
                      setBuyDmfAmount(Number(e.target.value) || 0)
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold focus:border-emerald-600 focus:outline-none"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[100, 200, 500, 1000].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setBuyDmfAmount(q)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        {formatDMF(q)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/70 flex items-center justify-between text-sm">
                  <span className="text-indigo-950 font-medium">
                    Thành tiền ước tính:
                  </span>
                  <strong className="text-indigo-900">
                    {formatVND(
                      (buyDmfAmount || 0) * campaign.unitPriceVND
                    )}
                  </strong>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setWalletModal(null)}
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Xác nhận mua DMF
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <StoreDetailModal
        item={detailItem}
        userADMF={user.admfBalance}
        onClose={() => setDetailItem(null)}
        onConfirmRedeem={handleRedeemStoreItem}
      />

      {activeReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-semibold text-emerald-700">
                  Báo cáo minh bạch Quỹ cộng đồng
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  {activeReport.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveReport(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="text-[11px] text-slate-500">Đã trích lập</div>
                  <div className="text-xs sm:text-sm font-bold text-emerald-700 mt-0.5">
                    {activeReport.inflowText}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="text-[11px] text-slate-500">Đã hỗ trợ</div>
                  <div className="text-xs sm:text-sm font-bold text-indigo-700 mt-0.5">
                    {activeReport.supportText}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="text-[11px] text-slate-500">Thành viên</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                    {activeReport.membersSupported} người
                  </div>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed pt-1">
                {activeReport.summary}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleDownloadReport(activeReport)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <Download className="w-4 h-4" />
                <span>Tải báo cáo</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveReport(null)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {docModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                Tài liệu tổng quan — 601 Protocol
              </h3>
              <button
                type="button"
                onClick={() => setDocModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                <strong>601 Protocol</strong> là khung kiến trúc kết nối các phân
                hệ cộng đồng như <strong>DMF NETWORK</strong>,{" "}
                <strong>601 Academy</strong> và <strong>601 Tools</strong>.
              </p>
              <p>
                Thành viên tham gia check-in giữ chuỗi (5 vDMF tới tối đa 20
                vDMF), làm nhiệm vụ, mời bạn bè và quy đổi{" "}
                <strong>5 vDMF = 1 aDMF</strong> để đổi quyền lợi tại Cửa hàng.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setDocModalOpen(false);
                  setQuizSubmitted(false);
                  setQuizModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Làm quiz nhận 200 vDMF
              </button>
              <button
                type="button"
                onClick={() => setDocModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {quizModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Quiz: Tìm hiểu 601 Protocol
                </h3>
                <p className="text-xs text-slate-500">
                  Trả lời đúng 3/3 câu để nhận thưởng +200 vDMF
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-5">
              {PROTOCOL_QUIZ_QUESTIONS.map((q) => (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200/70"
                >
                  <p className="text-sm font-semibold text-slate-900 mb-2.5">
                    Câu {q.id}: {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const selected = quizAnswers[q.id] === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setQuizSubmitted(false);
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }));
                          }}
                          className={`w-full text-left px-3.5 py-2 rounded-xl text-xs sm:text-sm border transition-colors ${
                            selected
                              ? "bg-indigo-600 text-white border-indigo-600 font-semibold"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {quizSubmitted && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-semibold text-emerald-900">
                  Kết quả: Đúng {quizScore}/{PROTOCOL_QUIZ_QUESTIONS.length} câu.{" "}
                  {quizScore === PROTOCOL_QUIZ_QUESTIONS.length
                    ? "Đã cộng +200 vDMF!"
                    : "Hãy chọn lại các đáp án chưa chính xác và nộp lại."}
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Nộp bài Quiz
              </button>
              <button
                type="button"
                onClick={() => setQuizModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {logoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-sm w-full p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              Xác nhận đăng xuất
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Bạn đang đăng nhập với tài khoản{" "}
              <strong>{user.fullName}</strong> ({user.tier}). Bạn có muốn kết
              thúc phiên xem hiện tại?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLogoutModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                Ở lại
              </button>
              <button
                type="button"
                onClick={() => {
                  setLogoutModalOpen(false);
                  handleSelectTab("overview");
                   pushToast("Đã đăng xuất", "Chào mừng quay lại DMF NETWORK.");
                }}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
}

