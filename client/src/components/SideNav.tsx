// Design: 数据新闻学 + 深色科技感 — 左侧固定导航，模块目录
import { useState, useEffect } from "react";
import { modulesData } from "@/data/researchData";

const navItems = [
  { id: "overview", label: "市场总览", icon: "◎" },
  ...modulesData.map((m) => ({ id: `module-${m.id}`, label: m.short_name, icon: m.icon, color: m.color })),
  { id: "conclusion", label: "战略结论", icon: "★" },
];

export default function SideNav() {
  const [activeId, setActiveId] = useState("overview");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollY = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollY) {
          setActiveId(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden w-10 h-10 rounded-lg flex items-center justify-center"
        style={{
          background: "oklch(0.18 0.04 240)",
          border: "1px solid oklch(0.25 0.04 240)",
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-foreground text-lg">{isOpen ? "✕" : "☰"}</span>
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: "oklch(0 0 0 / 0.5)" }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav
        className={`fixed top-0 left-0 h-full z-40 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{
          width: "220px",
          background: "oklch(0.11 0.035 240)",
          borderRight: "1px solid oklch(0.20 0.04 240)",
        }}
      >
        {/* Logo */}
        <div
          className="p-5 flex-shrink-0"
          style={{ borderBottom: "1px solid oklch(0.18 0.04 240)" }}
        >
          <div
            className="text-sm font-bold gradient-text"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            外贸AI Claw
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">市场调研报告 2025</div>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          <div className="text-xs text-muted-foreground uppercase tracking-wider px-2 mb-3 font-medium">
            报告目录
          </div>
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              const color = (item as any).color;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 flex items-center gap-2.5"
                    style={
                      isActive
                        ? {
                            background: color ? `${color}18` : "oklch(0.72 0.19 220 / 0.15)",
                            color: color || "oklch(0.75 0.2 220)",
                            fontWeight: 600,
                          }
                        : {
                            color: "oklch(0.60 0.02 240)",
                          }
                    }
                  >
                    <span className="text-base leading-none flex-shrink-0">{item.icon}</span>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: color || "oklch(0.75 0.2 220)" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer */}
        <div
          className="p-4 flex-shrink-0 text-xs text-muted-foreground"
          style={{ borderTop: "1px solid oklch(0.18 0.04 240)" }}
        >
          <div>数据来源：行业报告 & AI调研</div>
          <div className="mt-0.5 opacity-60">May 2025 · Manus AI</div>
        </div>
      </nav>
    </>
  );
}
