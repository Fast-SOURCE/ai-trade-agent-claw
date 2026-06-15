import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useState } from "react";

const modules = [
  { path: "/brain", icon: "🧠", label: "企业AI大脑", labelEn: "AI Brain", color: "#2D7FF9" },
  { path: "/site", icon: "🌐", label: "AI独立站", labelEn: "AI Website", color: "#2DC896" },
  { path: "/social", icon: "📱", label: "AI社媒", labelEn: "AI Social", color: "#B464F9" },
  { path: "/leads", icon: "🎯", label: "AI自动获客", labelEn: "AI Leads", color: "#F5A623" },
  { path: "/crm", icon: "💼", label: "AI CRM", labelEn: "AI CRM", color: "#F96464" },
];

interface AppLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
  actions?: React.ReactNode;
}

export default function AppLayout({ children, title, subtitle, badge, badgeColor = "#2D7FF9", actions }: AppLayoutProps) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#0A1628" }}>
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col flex-shrink-0 transition-all duration-300",
          collapsed ? "w-16" : "w-56"
        )}
        style={{
          background: "#080F1E",
          borderRight: "1px solid rgba(45,127,249,0.1)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5" style={{ borderBottom: "1px solid rgba(45,127,249,0.1)" }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #2D7FF9, #B464F9)" }}>
            <span className="text-white font-bold text-sm">AI</span>
          </div>
          {!collapsed && (
            <div>
              <div className="font-bold text-white text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>外贸AI Claw</div>
              <div className="text-xs" style={{ color: "#4A6080" }}>MVP v1.0</div>
            </div>
          )}
          <button
            className="ml-auto text-xs rounded p-1 transition-colors"
            style={{ color: "#4A6080" }}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? "▶" : "◀"}
          </button>
        </div>

        {/* Dashboard link */}
        <Link href="/">
          <div className={cn(
            "flex items-center gap-3 mx-2 mt-3 mb-1 rounded-lg px-3 py-2.5 transition-all cursor-pointer",
            location === "/" ? "bg-blue-500/10 text-blue-400" : "text-slate-400 hover:bg-white/5 hover:text-white"
          )}>
            <span className="text-base flex-shrink-0">📊</span>
            {!collapsed && <span className="text-sm font-medium">控制台</span>}
          </div>
        </Link>

        {/* Divider */}
        <div className="mx-4 my-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />
        {!collapsed && <div className="px-4 mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "#2D5070" }}>五大模块</div>}

        {/* Module nav */}
        <nav className="flex flex-col gap-1 px-2 flex-1">
          {modules.map((mod) => {
            const active = location === mod.path;
            return (
              <Link key={mod.path} href={mod.path}>
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all cursor-pointer",
                    active ? "text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                  )}
                  style={active ? {
                    background: `${mod.color}18`,
                    borderLeft: `2px solid ${mod.color}`,
                  } : {}}
                >
                  <span className="text-base flex-shrink-0">{mod.icon}</span>
                  {!collapsed && (
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm font-medium truncate">{mod.label}</span>
                    </div>
                  )}
                  {!collapsed && active && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: mod.color }} />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Settings link */}
        <Link href="/settings">
          <div className={cn(
            "flex items-center gap-3 mx-2 mb-1 rounded-lg px-3 py-2.5 transition-all cursor-pointer",
            location === "/settings" ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
          )}>
            <span className="text-base flex-shrink-0">⚙️</span>
            {!collapsed && <span className="text-sm font-medium">AI设置</span>}
          </div>
        </Link>

        {/* Bottom user info */}
        <div className="p-3" style={{ borderTop: "1px solid rgba(45,127,249,0.1)" }}>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #2D7FF9, #B464F9)" }}>
              <span className="text-white text-xs font-bold">A</span>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="text-xs font-medium text-white truncate">admin</div>
                <div className="text-xs" style={{ color: "#4A6080" }}>战略演示账户</div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-3 flex-shrink-0"
          style={{
            background: "#080F1E",
            borderBottom: "1px solid rgba(45,127,249,0.1)",
          }}>
          <div className="flex items-center gap-3 min-w-0">
            {badge && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                style={{ background: `${badgeColor}20`, color: badgeColor, border: `1px solid ${badgeColor}40` }}>
                {badge}
              </span>
            )}
            <div className="min-w-0">
              <h1 className="font-bold text-white text-base truncate" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{title}</h1>
              {subtitle && <p className="text-xs truncate" style={{ color: "#4A6080" }}>{subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            {actions}
            <div className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
              style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896", border: "1px solid rgba(45,200,150,0.2)" }}>
              <span className="status-dot-green" />
              <span>演示模式</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto" style={{ background: "#0A1628" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
