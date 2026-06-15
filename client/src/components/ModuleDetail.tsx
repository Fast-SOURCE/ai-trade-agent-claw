// Design: 数据新闻学 + 深色科技感 — 模块详情展示，含竞品对比、痛点、机会、技术亮点
import { useState } from "react";
import { ModuleData } from "@/data/researchData";
import { useCountUp, useIntersectionObserver } from "@/hooks/useCountUp";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      className="rounded-lg p-4"
      style={{
        background: "oklch(0.13 0.03 240)",
        border: `1px solid ${color}30`,
      }}
    >
      <div
        className="text-lg font-bold mb-1"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          color,
        }}
      >
        {value}
      </div>
      <div className="text-xs text-muted-foreground leading-tight">{label}</div>
    </div>
  );
}

function MarketBar({ module }: { module: ModuleData }) {
  const { ref, isVisible } = useIntersectionObserver(0.2);
  const val2024 = useCountUp(module.market_size_2024_num, 1500, isVisible, 2);
  const val2030 = useCountUp(module.market_size_2030_num, 1800, isVisible, 2);
  const cagr = useCountUp(module.cagr_num, 1200, isVisible, 1);

  const data = [
    { name: "2024年", value: module.market_size_2024_num },
    { name: "2030年(预测)", value: module.market_size_2030_num },
  ];

  return (
    <div ref={ref}>
      {/* Animated numbers */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div
            className="text-3xl font-bold"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: module.color }}
          >
            ${val2024}B
          </div>
          <div className="text-xs text-muted-foreground mt-1">2024年规模</div>
        </div>
        <div className="text-center">
          <div
            className="text-3xl font-bold"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "oklch(0.82 0.18 85)",
            }}
          >
            ${val2030}B
          </div>
          <div className="text-xs text-muted-foreground mt-1">2030年预测</div>
        </div>
        <div className="text-center">
          <div
            className="text-3xl font-bold"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "oklch(0.72 0.18 160)",
            }}
          >
            {cagr}%
          </div>
          <div className="text-xs text-muted-foreground mt-1">年复合增长率</div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0.04 240)" />
            <XAxis
              dataKey="name"
              tick={{ fill: "oklch(0.60 0.02 240)", fontSize: 11, fontFamily: "Noto Sans SC" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "oklch(0.60 0.02 240)", fontSize: 10, fontFamily: "JetBrains Mono" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}B`}
            />
            <Tooltip
              contentStyle={{
                background: "oklch(0.18 0.04 240)",
                border: `1px solid ${module.color}40`,
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(v: any) => [`$${Number(v).toFixed(2)}B`]}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              <Cell fill={module.color} opacity={0.7} />
              <Cell fill="oklch(0.82 0.18 85)" opacity={0.7} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function ModuleDetail({ module }: { module: ModuleData }) {
  const [activeTab, setActiveTab] = useState<"overview" | "competitors" | "analysis">("overview");

  const tabs = [
    { id: "overview" as const, label: "市场概览" },
    { id: "competitors" as const, label: "竞品分析" },
    { id: "analysis" as const, label: "深度分析" },
  ];

  return (
    <div
      id={`module-${module.id}`}
      className="rounded-xl overflow-hidden mb-8"
      style={{
        background: "oklch(0.14 0.035 240)",
        border: `1px solid ${module.color}25`,
        boxShadow: `0 0 40px ${module.color}08`,
      }}
    >
      {/* Module Header */}
      <div
        className="p-6 pb-4"
        style={{
          background: `linear-gradient(135deg, ${module.color}12 0%, transparent 60%)`,
          borderBottom: `1px solid ${module.color}20`,
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: `${module.color}18`, border: `1px solid ${module.color}30` }}
            >
              {module.icon}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2
                  className="text-xl font-bold"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: module.color }}
                >
                  {module.module_name}
                </h2>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full border font-medium ${module.tagClass}`}
                >
                  CAGR {module.cagr}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {module.description}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
              style={
                activeTab === tab.id
                  ? {
                      background: `${module.color}20`,
                      color: module.color,
                      border: `1px solid ${module.color}40`,
                    }
                  : {
                      color: "oklch(0.55 0.02 240)",
                      border: "1px solid transparent",
                    }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Market data */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                市场规模 & 增长
              </h3>
              <MarketBar module={module} />
            </div>

            {/* Right: Key stats */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                关键统计数据
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {module.key_stats.slice(0, 6).map((stat, i) => (
                  <StatCard key={i} label={stat.label} value={stat.value} color={module.color} />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "competitors" && (
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              主要竞争对手分析
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: "1px solid oklch(0.22 0.04 240)" }}>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">产品/公司</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">核心特点</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">定价</th>
                  </tr>
                </thead>
                <tbody>
                  {module.key_players.map((player, i) => (
                    <tr
                      key={i}
                      className="transition-colors"
                      style={{ borderBottom: "1px solid oklch(0.18 0.03 240)" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = `${module.color}08`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }}
                    >
                      <td className="py-3 px-4">
                        <span
                          className="font-semibold"
                          style={{ color: module.color }}
                        >
                          {player.name}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-foreground/80 leading-relaxed">{player.feature}</td>
                      <td className="py-3 px-4">
                        <span
                          className="text-xs px-2 py-1 rounded font-mono"
                          style={{
                            background: "oklch(0.18 0.03 240)",
                            color: "oklch(0.75 0.02 240)",
                          }}
                        >
                          {player.pricing}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "analysis" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pain Points */}
            <div>
              <h3
                className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"
                style={{ color: "oklch(0.65 0.22 30)" }}
              >
                <span>⚠</span> 用户核心痛点
              </h3>
              <ul className="space-y-2">
                {module.pain_points.map((p, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-foreground/80 leading-relaxed"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "oklch(0.65 0.22 30)" }}
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Opportunities */}
            <div>
              <h3
                className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"
                style={{ color: "oklch(0.72 0.18 160)" }}
              >
                <span>✦</span> 市场机会
              </h3>
              <ul className="space-y-2">
                {module.opportunities.map((o, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-foreground/80 leading-relaxed"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "oklch(0.72 0.18 160)" }}
                    />
                    {o}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Highlights */}
            <div>
              <h3
                className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"
                style={{ color: module.color }}
              >
                <span>⚡</span> 核心技术亮点
              </h3>
              <div className="flex flex-wrap gap-2">
                {module.tech_highlights.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1.5 rounded-full border"
                    style={{
                      background: `${module.color}10`,
                      color: module.color,
                      borderColor: `${module.color}30`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenges */}
            <div>
              <h3
                className="text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"
                style={{ color: "oklch(0.72 0.19 220)" }}
              >
                <span>◈</span> 市场挑战
              </h3>
              <ul className="space-y-2">
                {module.challenges.map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-foreground/80 leading-relaxed"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "oklch(0.72 0.19 220)" }}
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {/* Trend Summary */}
            <div className="md:col-span-2">
              <h3
                className="text-sm font-semibold uppercase tracking-wider mb-3"
                style={{ color: "oklch(0.82 0.18 85)" }}
              >
                📊 趋势总结
              </h3>
              <p
                className="text-sm leading-relaxed p-4 rounded-lg"
                style={{
                  background: "oklch(0.12 0.03 240)",
                  borderLeft: `3px solid ${module.color}`,
                  color: "oklch(0.80 0.01 240)",
                }}
              >
                {module.trend_summary}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
