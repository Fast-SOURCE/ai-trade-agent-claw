// Design: 数据新闻学 + 深色科技感 — 战略结论与建议
import { modulesData } from "@/data/researchData";

const strategicInsights = [
  {
    title: "五大模块协同效应是核心竞争壁垒",
    content:
      "外贸AI Claw的五大模块形成完整的外贸营销闭环：AI大脑提供知识基础 → AI独立站建立数字阵地 → AI社媒扩大品牌曝光 → AI获客精准触达买家 → AI CRM转化商机变现。单一模块的竞争对手众多，但五模块一体化的解决方案在市场上极为稀缺，这是最强的护城河。",
    icon: "⬡",
    color: "oklch(0.75 0.2 220)",
  },
  {
    title: "AI获客是最大市场，CRM是最高增长潜力",
    content:
      "AI自动获客模块2024年市场规模达$6.13B，是五大模块中最大的细分市场，验证了市场对自动化获客的强烈需求。AI CRM以28%的CAGR和$23B的2030年预测规模，展示了最高的长期增长潜力。精准商机库+客户确认的商业模式，将使AI CRM成为整个平台最重要的变现引擎。",
    icon: "◈",
    color: "oklch(0.82 0.18 85)",
  },
  {
    title: "GEO优化是AI独立站的2025年最大机会",
    content:
      "随着ChatGPT Search、Perplexity、Google AI Overview等AI搜索引擎的崛起，传统SEO正在向GEO（生成式引擎优化）演进。能够被AI搜索引擎引用的外贸独立站将获得巨大流量红利。外贸AI Claw的AI独立站模块内置GEO优化，是市场上极少数具备此能力的工具，具有先发优势。",
    icon: "◎",
    color: "oklch(0.72 0.18 160)",
  },
  {
    title: "企业AI大脑是差异化的技术基础",
    content:
      "40.2%的CAGR使企业AI大脑成为增速最快的模块。以企业自有知识库驱动AI的模式（RAG架构），相比通用AI工具具有更高的准确性和专业性。外贸企业的产品知识、客户案例、行业规范等私有数据，将成为AI大脑的核心竞争力，也是其他模块智能化的基础。",
    icon: "✦",
    color: "oklch(0.68 0.20 300)",
  },
];

const recommendations = [
  { label: "优先发力", content: "AI获客模块（市场最大）+ AI CRM（增长最快）", priority: "high" },
  { label: "差异化突破", content: "GEO优化独立站 + 企业AI大脑知识库", priority: "medium" },
  { label: "生态构建", content: "五模块一体化平台，形成数据飞轮效应", priority: "high" },
  { label: "目标客群", content: "中小外贸企业（1-50人），痛点最强，付费意愿高", priority: "medium" },
  { label: "定价策略", content: "SaaS订阅制 + 商机按效果付费，降低客户决策门槛", priority: "high" },
  { label: "技术护城河", content: "指纹浏览器+AI自动化+私有知识库，三重技术壁垒", priority: "medium" },
];

export default function Conclusion() {
  return (
    <section id="conclusion" className="py-12">
      {/* Section header */}
      <div className="mb-10">
        <div
          className="text-xs font-mono uppercase tracking-widest mb-3"
          style={{ color: "oklch(0.72 0.19 220)" }}
        >
          Strategic Insights
        </div>
        <h2
          className="text-3xl font-bold mb-3"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="gradient-text">战略结论</span>
          <span className="text-foreground/90"> 与市场建议</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl">
          基于五大模块的深度调研数据，以下是对外贸AI Claw产品战略的核心洞察与建议。
        </p>
      </div>

      {/* Strategic insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {strategicInsights.map((insight, i) => (
          <div
            key={i}
            className="rounded-xl p-5"
            style={{
              background: "oklch(0.14 0.035 240)",
              border: `1px solid ${insight.color}20`,
            }}
          >
            <div className="flex items-start gap-3 mb-3">
              <span
                className="text-xl flex-shrink-0 mt-0.5"
                style={{ color: insight.color }}
              >
                {insight.icon}
              </span>
              <h3
                className="font-semibold text-base leading-snug"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: insight.color }}
              >
                {insight.title}
              </h3>
            </div>
            <p className="text-sm text-foreground/75 leading-relaxed pl-8">
              {insight.content}
            </p>
          </div>
        ))}
      </div>

      {/* Module market summary table */}
      <div
        className="rounded-xl overflow-hidden mb-10"
        style={{
          background: "oklch(0.14 0.035 240)",
          border: "1px solid oklch(0.22 0.04 240)",
        }}
      >
        <div
          className="px-6 py-4"
          style={{ borderBottom: "1px solid oklch(0.20 0.04 240)" }}
        >
          <h3
            className="font-semibold"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            五大模块市场数据汇总
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid oklch(0.20 0.04 240)" }}>
                {["模块", "2024年规模", "2030年预测", "CAGR", "核心机会"].map((h) => (
                  <th
                    key={h}
                    className="text-left py-3 px-4 text-xs uppercase tracking-wider"
                    style={{ color: "oklch(0.55 0.02 240)", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modulesData.map((m, i) => (
                <tr
                  key={i}
                  style={{ borderBottom: "1px solid oklch(0.17 0.03 240)" }}
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span>{m.icon}</span>
                      <span className="font-medium" style={{ color: m.color }}>
                        {m.short_name}
                      </span>
                    </div>
                  </td>
                  <td
                    className="py-3 px-4 font-mono text-sm"
                    style={{ color: "oklch(0.75 0.2 220)" }}
                  >
                    {m.market_size_2024}
                  </td>
                  <td
                    className="py-3 px-4 font-mono text-sm"
                    style={{ color: "oklch(0.82 0.18 85)" }}
                  >
                    {m.market_size_2030}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className="text-xs px-2 py-0.5 rounded font-mono font-bold"
                      style={{
                        background: `${m.color}15`,
                        color: m.color,
                      }}
                    >
                      {m.cagr}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-foreground/70 text-xs max-w-xs">
                    {m.opportunities[0]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <h3
          className="text-lg font-semibold mb-5"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          产品战略建议
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, i) => (
            <div
              key={i}
              className="rounded-lg p-4"
              style={{
                background: "oklch(0.14 0.035 240)",
                border: `1px solid ${rec.priority === "high" ? "oklch(0.72 0.19 220 / 0.3)" : "oklch(0.22 0.04 240)"}`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={
                    rec.priority === "high"
                      ? {
                          background: "oklch(0.72 0.19 220 / 0.15)",
                          color: "oklch(0.75 0.2 220)",
                        }
                      : {
                          background: "oklch(0.82 0.18 85 / 0.15)",
                          color: "oklch(0.82 0.18 85)",
                        }
                  }
                >
                  {rec.label}
                </span>
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed">{rec.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div
        className="mt-10 p-5 rounded-xl text-sm text-muted-foreground leading-relaxed"
        style={{
          background: "oklch(0.12 0.03 240)",
          borderLeft: "3px solid oklch(0.72 0.19 220 / 0.5)",
        }}
      >
        <strong className="text-foreground/80">数据说明：</strong>
        本报告数据来源于多个行业研究机构和市场分析报告，包括 Grand View Research、MarketsandMarkets、Statista 等权威数据源，结合 AI 辅助调研整理。市场规模数据为全球细分市场估算，CAGR 为2024-2030年预测值。部分数据因统计口径不同可能存在差异，仅供参考。报告生成时间：2025年5月。
      </div>
    </section>
  );
}
