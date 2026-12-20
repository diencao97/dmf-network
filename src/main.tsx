import React, { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { AuthGate, AuthPage } from "./AuthGate";
import { LandingPage } from "./LandingPage";
import "./index.css";

const App = lazy(() => import("./App"));
const AdminDashboard = lazy(() => import("./AdminDashboard").then(module => ({ default: module.AdminDashboard })));
const path = window.location.pathname;
const isAdmin = path.endsWith("/admin.html");
const isDashboard = path === "/dashboard" || path.endsWith("/dashboard.html");
const isLogin = path === "/login";
const isRegister = path === "/register";
const Root = isAdmin ? () => <AuthGate admin><AdminDashboard /></AuthGate> : isDashboard ? () => <AuthGate><App /></AuthGate> : isLogin ? () => <AuthPage /> : isRegister ? () => <AuthPage initialRegister /> : () => <LandingPage />;

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Đang tải DMF NETWORK…</div>}><Root /></Suspense>
  </React.StrictMode>,
);
