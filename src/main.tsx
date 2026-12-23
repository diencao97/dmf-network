import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { AuthGate, AuthPage } from "./AuthGate";
import { LandingPage } from "./LandingPage";
import "./index.css";

const App = lazy(() => import("./App"));
const DepositPage = lazy(() => import("./DepositPage"));
const AdminDashboard = lazy(() => import("./AdminDashboard").then(module => ({ default: module.AdminDashboard })));
const path = window.location.pathname;
const referralMatch = path.match(/^\/r\/(DMF-[0-9a-f]{16})$/i);
if (referralMatch) {
  window.sessionStorage.setItem("dmf_referral_code", referralMatch[1].toUpperCase());
  window.history.replaceState({}, "", "/register");
}
const resolvedPath = window.location.pathname;
const isAdmin = resolvedPath.endsWith("/admin.html");
const isDashboard = resolvedPath === "/dashboard" || resolvedPath.endsWith("/dashboard.html");
const isDeposit = resolvedPath === "/deposit" || resolvedPath.endsWith("/deposit.html");
const isLogin = resolvedPath === "/login";
const isRegister = resolvedPath === "/register";
const Root = isAdmin ? () => <AuthGate admin><AdminDashboard /></AuthGate> : isDeposit ? () => <AuthGate><DepositPage /></AuthGate> : isDashboard ? () => <AuthGate><App /></AuthGate> : isLogin ? () => <AuthPage /> : isRegister ? () => <AuthPage initialRegister /> : () => <LandingPage />;

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Đang tải DMF NETWORK…</div>}><Root /></Suspense>
  </React.StrictMode>,
);
