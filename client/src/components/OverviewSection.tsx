// Design: 数据新闻学 + 深色科技感 — 市场总览区域，包含多个图表
import {
  MarketSizeBarChart,
  CagrBarChart,
  GrowthLineChart,
  RadarComparisonChart,
} from "./MarketOverviewChart";

export default function OverviewSection() {
  return (
    <section id="overview" className="py-12">
      {/* Section header */}
      <div className="mb-8">
        <div
          className="text-xs font-mono uppercase tracking-widest mb-3"
          style={{ color: "oklch(0.72 0.19 220)" }}
        >
          Market Overview
        </div>
        <h2
          className="text-3xl font-bold mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="gradient-text">五大模块</span>
          <span className="text-foreground/90"> 市场总览</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          AI外贸智能体五大模块2024年合计市场规模约 <strong className="neon-blue">$19.1B</strong>，
          预计2030年增长至 <strong className="neon-gold">$90.4B</strong>，
          平均年复合增长率 <strong style={{ color: "oklch(0.72 0.18 160)" }}>29.9%</strong>。
        </p>
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Market Size Comparison */}
        <div
          className="rounded-xl p-5 glow-border"
          style={{ background: "oklch(0.14 0.035 240)" }}
        >
          <h3
            className="text-sm font-semibold mb-1"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            市场规模对比
          </h3>
          <p className="text-xs text-muted-foreground mb-4">2024年 vs 2030年预测（单位：$B）</p>
          <MarketSizeBarChart />
        </div>

        {/* CAGR Comparison */}
        <div
          className="rounded-xl p-5"
          style={{
            background: "oklch(0.14 0.035 240)",
            border: "1px solid oklch(0.78 0.18 85 / 0.25)",
            boxShadow: "0 0 20px oklch(0.78 0.18 85 / 0.05)",
          }}
        >
          <h3
            className="text-sm font-semibold mb-1"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            年复合增长率（CAGR）对比
          </h3>
          <p className="text-xs text-muted-foreground mb-4">2024–2030年预测增速</p>
          <CagrBarChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth Projection */}
        <div
          className="rounded-xl p-5 glow-border"
          style={{ background: "oklch(0.14 0.035 240)" }}
        >
          <h3
            className="text-sm font-semibold mb-1"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            市场规模增长预测
          </h3>
          <p className="text-xs text-muted-foreground mb-4">2024–2030年各模块增长趋势（$B）</p>
          <GrowthLineChart />
        </div>

        {/* Radar Chart */}
        <div
          className="rounded-xl p-5"
          style={{
            background: "oklch(0.14 0.035 240)",
            border: "1px solid oklch(0.68 0.20 300 / 0.25)",
            boxShadow: "0 0 20px oklch(0.68 0.20 300 / 0.05)",
          }}
        >
          <h3
            className="text-sm font-semibold mb-1"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            五维综合评估雷达图
          </h3>
          <p className="text-xs text-muted-foreground mb-4">市场规模 / 增长速度 / 竞争激烈度 / 技术成熟度 / 市场机会</p>
          <RadarComparisonChart />
        </div>
      </div>
    </section>
  );
}
