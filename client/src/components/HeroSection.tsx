// Design: 数据新闻学 + 深色科技感 — 英雄区展示总体市场数据，网格背景，数字计数动画
import { useCountUp, useIntersectionObserver } from "@/hooks/useCountUp";
import { totalMarket } from "@/data/researchData";

function AnimatedStat({
  value,
  suffix,
  label,
  color,
  decimals = 1,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
  decimals?: number;
}) {
  const { ref, isVisible } = useIntersectionObserver(0.1);
  const count = useCountUp(value, 1800, isVisible, decimals);

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-5xl font-bold mb-2"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          color,
          textShadow: `0 0 30px ${color}60`,
        }}
      >
        ${count}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground tracking-wider uppercase">{label}</div>
    </div>
  );
}

export default function HeroSection() {
  const total2024 = parseFloat(totalMarket.total2024);
  const total2030 = parseFloat(totalMarket.total2030);
  const avgCagr = parseFloat(totalMarket.avgCagr);

  return (
    <section className="relative min-h-[420px] flex flex-col justify-center overflow-hidden grid-bg">
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.72 0.19 220 / 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Decorative lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.19 220 / 0.6), oklch(0.78 0.18 85 / 0.6), transparent)",
        }}
      />

      <div className="container relative z-10 py-16">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span
            className="text-xs font-mono px-4 py-1.5 rounded-full border tracking-widest uppercase"
            style={{
              borderColor: "oklch(0.72 0.19 220 / 0.4)",
              color: "oklch(0.72 0.19 220)",
              background: "oklch(0.72 0.19 220 / 0.08)",
            }}
          >
            Wide Research Report · 2025
          </span>
        </div>

        {/* Title */}
        <h1
          className="text-center text-4xl md:text-6xl font-bold mb-4 leading-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="gradient-text">AI外贸智能体</span>
          <br />
          <span className="text-foreground/90">市场深度调研报告</span>
        </h1>

        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12 text-base leading-relaxed">
          基于外贸AI Claw五大模块架构，对企业AI大脑、AI独立站、AI社媒、AI自动获客、AI CRM
          进行全球市场深度调研，数据覆盖2024–2030年市场预测。
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <AnimatedStat
            value={total2024}
            suffix="B"
            label="2024年五模块总市场规模"
            color="oklch(0.75 0.2 220)"
            decimals={1}
          />
          <AnimatedStat
            value={total2030}
            suffix="B"
            label="2030年预测总规模"
            color="oklch(0.82 0.18 85)"
            decimals={1}
          />
          <div className="text-center">
            <div
              className="text-5xl font-bold mb-2"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "oklch(0.72 0.18 160)",
                textShadow: "0 0 30px oklch(0.72 0.18 160 / 0.6)",
              }}
            >
              {avgCagr}%
            </div>
            <div className="text-sm text-muted-foreground tracking-wider uppercase">平均年复合增长率</div>
          </div>
        </div>

        {/* Module pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {[
            { label: "🧠 企业AI大脑", cls: "tag-brain" },
            { label: "🌐 AI独立站", cls: "tag-site" },
            { label: "📱 AI社媒", cls: "tag-social" },
            { label: "🎯 AI自动获客", cls: "tag-leads" },
            { label: "💼 AI CRM", cls: "tag-crm" },
          ].map((t) => (
            <span
              key={t.label}
              className={`text-sm px-4 py-1.5 rounded-full border font-medium ${t.cls}`}
            >
              {t.label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, oklch(0.10 0.035 240))",
        }}
      />
    </section>
  );
}
