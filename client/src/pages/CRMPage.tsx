import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { crmOpportunities, kanbanStages, crmMetrics } from "@/data/demoData";
import { toast } from "sonner";
import { exportCRMToExcel } from "@/lib/exportExcel";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";

const stageColors: Record<string, string> = {
  prospect: "#4A6080",
  qualified: "#2D7FF9",
  proposal: "#B464F9",
  negotiation: "#F5A623",
  closed_won: "#2DC896",
};

const stageLabels: Record<string, string> = {
  prospect: "潜在客户",
  qualified: "已确认",
  proposal: "已报价",
  negotiation: "谈判中",
  closed_won: "已成交",
};

export default function CRMPage() {
  const [selectedOpp, setSelectedOpp] = useState<typeof crmOpportunities[0] | null>(null);
  const [unlocking, setUnlocking] = useState<number | null>(null);
  const [unlockedIds, setUnlockedIds] = useState<Set<number>>(new Set([1, 2, 3]));

  const handleUnlock = (id: number) => {
    setUnlocking(id);
    setTimeout(() => {
      setUnlocking(null);
      setUnlockedIds(prev => new Set(Array.from(prev).concat(id)));
      toast.success("🔓 商机详情已解锁！扣除10积分");
    }, 1200);
  };

  const radarData = [
    { subject: "采购意向", A: 90, fullMark: 100 },
    { subject: "预算匹配", A: 75, fullMark: 100 },
    { subject: "决策权限", A: 85, fullMark: 100 },
    { subject: "时间紧迫", A: 70, fullMark: 100 },
    { subject: "竞争态势", A: 60, fullMark: 100 },
    { subject: "关系深度", A: 80, fullMark: 100 },
  ];

  const pipelineData = kanbanStages.map(s => ({
    name: s.label,
    count: crmOpportunities.filter(o => o.stage === s.id).length,
    color: stageColors[s.id],
  }));

  return (
    <AppLayout
      title="AI CRM"
      subtitle="精准商机库 · 客户画像 · 销售管道"
      badge="Module 05"
      badgeColor="#F96464"
    >
      <div className="p-6">
        <Tabs defaultValue="pipeline">
          <TabsList className="mb-6" style={{ background: "#0F2040", border: "1px solid rgba(249,100,100,0.15)" }}>
            <TabsTrigger value="pipeline">📋 销售管道</TabsTrigger>
            <TabsTrigger value="opportunities">💎 精准商机库</TabsTrigger>
            <TabsTrigger value="profile">🎯 客户画像</TabsTrigger>
          </TabsList>

          {/* ── Tab 1: Pipeline ── */}
          <TabsContent value="pipeline">
            <div className="space-y-5">
              {/* KPI row */}
              <div className="grid grid-cols-5 gap-4">
                {[
                  { label: "活跃商机", value: crmMetrics.totalOpportunities, color: "#2D7FF9" },
                  { label: "管道总值", value: crmMetrics.totalValue, color: "#F96464" },
                  { label: "平均订单", value: crmMetrics.avgDealSize, color: "#B464F9" },
                  { label: "成交率", value: `${crmMetrics.winRate}%`, color: "#2DC896" },
                  { label: "本月收入", value: crmMetrics.thisMonthRevenue, color: "#F5A623" },
                ].map(m => (
                  <div key={m.label} className="rounded-xl p-4" style={{ background: "#0F2040", border: `1px solid ${m.color}20` }}>
                    <div className="text-xs mb-1" style={{ color: "#4A6080" }}>{m.label}</div>
                    <div className="text-xl font-bold" style={{ color: m.color, fontFamily: "Space Grotesk, sans-serif" }}>{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Kanban */}
              <div className="grid grid-cols-5 gap-3">
                {kanbanStages.map(stage => {
                  const opps = crmOpportunities.filter(o => o.stage === stage.id);
                  return (
                    <div key={stage.id} className="rounded-xl p-3" style={{ background: "#0F2040", border: `1px solid ${stageColors[stage.id]}20` }}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold" style={{ color: stageColors[stage.id] }}>{stage.label}</span>
                        <span className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                          style={{ background: `${stageColors[stage.id]}20`, color: stageColors[stage.id] }}>
                          {opps.length}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {opps.map(opp => (
                          <div key={opp.id}
                            className="rounded-lg p-3 cursor-pointer transition-all hover:scale-[1.02]"
                            style={{ background: "#112240", border: `1px solid ${stageColors[opp.stage]}20` }}
                            onClick={() => setSelectedOpp(opp)}>
                            <div className="text-xs font-semibold text-white truncate">{opp.company}</div>
                            <div className="text-xs mt-0.5 truncate" style={{ color: "#4A6080" }}>{opp.country}</div>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs font-bold" style={{ color: "#2DC896", fontFamily: "Space Grotesk, sans-serif" }}>{opp.value}</span>
                              <span className="text-xs" style={{ color: stageColors[opp.stage] }}>{opp.probability}%</span>
                            </div>
                          </div>
                        ))}
                        {stage.id === "closed_won" && (
                          <>
                            {[
                              { company: "Luminos GmbH", value: "$67K", country: "🇩🇪" },
                              { company: "Gulf Lighting", value: "$120K", country: "🇦🇪" },
                              { company: "AusBright", value: "$52K", country: "🇦🇺" },
                            ].map(w => (
                              <div key={w.company} className="rounded-lg p-3" style={{ background: "#112240", border: "1px solid rgba(45,200,150,0.2)" }}>
                                <div className="text-xs font-semibold text-white">{w.company}</div>
                                <div className="text-xs mt-0.5" style={{ color: "#4A6080" }}>{w.country}</div>
                                <div className="text-xs font-bold mt-1" style={{ color: "#2DC896" }}>{w.value} ✓</div>
                              </div>
                            ))}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Selected opp detail */}
              {selectedOpp && (
                <div className="rounded-xl p-5" style={{ background: "#0F2040", border: `1px solid ${stageColors[selectedOpp.stage]}30` }}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{selectedOpp.company}</h3>
                      <div className="text-sm mt-0.5" style={{ color: "#4A6080" }}>{selectedOpp.country} · {selectedOpp.contact} · {selectedOpp.value}</div>
                    </div>
                    <button onClick={() => setSelectedOpp(null)} className="text-xs" style={{ color: "#4A6080" }}>✕ 关闭</button>
                  </div>
                  <div className="rounded-lg p-3" style={{ background: "rgba(45,127,249,0.06)", border: "1px solid rgba(45,127,249,0.15)" }}>
                    <div className="text-xs font-semibold mb-1" style={{ color: "#2D7FF9" }}>🤖 AI商机洞察</div>
                    <p className="text-sm" style={{ color: "#C8D8F0" }}>{selectedOpp.aiInsight}</p>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button onClick={() => toast.success("跟进任务已创建！")}
                      className="px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                      style={{ background: "#2D7FF9", color: "#fff" }}>
                      📅 创建跟进任务
                    </button>
                    <button onClick={() => toast.success("AI邮件已发送！")}
                      className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                      style={{ background: "#112240", color: "#F5A623", border: "1px solid rgba(245,166,35,0.3)" }}>
                      📧 AI发邮件
                    </button>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* ── Tab 2: Opportunities ── */}
          <TabsContent value="opportunities">
            <div className="space-y-3">
              <div className="rounded-xl p-4" style={{ background: "rgba(249,100,100,0.06)", border: "1px solid rgba(249,100,100,0.2)" }}>
                <div className="flex items-center gap-2">
                  <span>💡</span>
                  <p className="text-xs" style={{ color: "#F96464" }}>
                    精准商机库由AI自动筛选和评分。免费查看基础信息，解锁详情需消耗积分（10积分/条）。
                  </p>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden" style={{ background: "#0F2040", border: "1px solid rgba(249,100,100,0.12)" }}>
                <div className="grid text-xs font-semibold px-4 py-3" style={{
                  gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1.5fr",
                  color: "#4A6080", borderBottom: "1px solid rgba(255,255,255,0.05)"
                }}>
                  <span>公司</span><span>联系人</span><span>预估价值</span><span>AI评分</span><span>阶段</span><span>操作</span>
                </div>
                {crmOpportunities.map(opp => (
                  <div key={opp.id} className="grid items-center px-4 py-3 transition-all hover:bg-white/[0.02]"
                    style={{ gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr 1.5fr", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <div>
                      <div className="text-sm font-medium text-white">{opp.company}</div>
                      <div className="text-xs" style={{ color: "#4A6080" }}>{opp.country}</div>
                    </div>
                    <div>
                      {unlockedIds.has(opp.id) ? (
                        <div>
                          <div className="text-sm text-white">{opp.contact}</div>
                          <div className="text-xs" style={{ color: "#4A6080" }}>{opp.lastContact}</div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <div className="h-3 rounded" style={{ background: "#2D5070", width: 80 }} />
                          <span className="text-xs" style={{ color: "#4A6080" }}>🔒</span>
                        </div>
                      )}
                    </div>
                    <div className="text-sm font-bold" style={{ color: "#2DC896", fontFamily: "Space Grotesk, sans-serif" }}>{opp.value}</div>
                    <div>
                      <span className="text-sm font-bold" style={{ color: stageColors[opp.stage], fontFamily: "Space Grotesk, sans-serif" }}>{opp.score}</span>
                    </div>
                    <div>
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: `${stageColors[opp.stage]}15`, color: stageColors[opp.stage] }}>
                        {stageLabels[opp.stage]}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {unlockedIds.has(opp.id) ? (
                        <>
                          <button onClick={() => toast.success(`已查看 ${opp.company} 详情`)}
                            className="text-xs px-2.5 py-1.5 rounded-lg transition-all"
                            style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896", border: "1px solid rgba(45,200,150,0.3)" }}>
                            👁️ 查看
                          </button>
                          <button onClick={() => toast.success(`AI邮件已发送给 ${opp.contact}`)}
                            className="text-xs px-2.5 py-1.5 rounded-lg transition-all"
                            style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.3)" }}>
                            📧
                          </button>
                        </>
                      ) : (
                        <button onClick={() => handleUnlock(opp.id)} disabled={unlocking === opp.id}
                          className="text-xs px-2.5 py-1.5 rounded-lg transition-all hover:opacity-80"
                          style={{ background: "rgba(249,100,100,0.12)", color: "#F96464", border: "1px solid rgba(249,100,100,0.3)" }}>
                          {unlocking === opp.id ? "⟳ 解锁中..." : "🔓 解锁 (10积分)"}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => { exportCRMToExcel(crmOpportunities.map(o => ({ ...o }))); toast.success(`✅ 已导出 ${crmOpportunities.length} 条商机数据到Excel！`); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "rgba(45,200,150,0.12)", color: "#2DC896", border: "1px solid rgba(45,200,150,0.25)" }}>
                  📥 导出Excel ({crmOpportunities.length}条商机)
                </button>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 3: Profile ── */}
          <TabsContent value="profile">
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(249,100,100,0.12)" }}>
                <h3 className="font-bold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                  Nordic Light AS
                  <span className="ml-2 text-xs font-normal px-2 py-0.5 rounded-full" style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896" }}>
                    评分 95 · VIP
                  </span>
                </h3>
                <div className="text-xs mb-4" style={{ color: "#4A6080" }}>🇳🇴 Norway · Erik Andersen · VP Purchasing</div>
                <div className="space-y-3 mb-4">
                  {[
                    { label: "公司规模", value: "50-200人" },
                    { label: "年采购额", value: "$500K+" },
                    { label: "主要市场", value: "北欧、西欧" },
                    { label: "决策周期", value: "30-60天" },
                    { label: "付款方式", value: "T/T 30天" },
                    { label: "首次接触", value: "2026-05-15" },
                  ].map(f => (
                    <div key={f.label} className="flex items-center justify-between py-2"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <span className="text-xs" style={{ color: "#4A6080" }}>{f.label}</span>
                      <span className="text-xs font-medium text-white">{f.value}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg p-3" style={{ background: "rgba(45,127,249,0.06)", border: "1px solid rgba(45,127,249,0.15)" }}>
                  <div className="text-xs font-semibold mb-1" style={{ color: "#2D7FF9" }}>🤖 AI画像分析</div>
                  <p className="text-xs leading-relaxed" style={{ color: "#C8D8F0" }}>
                    该客户近期在LinkedIn发布了仓库扩建公告，采购需求强烈。历史采购记录显示偏好高端IP68产品，对价格敏感度低，更注重质量和交货期。建议优先推荐LED-Pro系列，并提供快速样品服务。
                  </p>
                </div>
              </div>
              <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(249,100,100,0.12)" }}>
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>AI评分雷达图</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.08)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: "#8BA8CC", fontSize: 11 }} />
                    <Radar name="客户评分" dataKey="A" stroke="#F96464" fill="#F96464" fillOpacity={0.2} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button onClick={() => toast.success("跟进计划已生成！")}
                    className="py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                    style={{ background: "#F96464", color: "#fff" }}>
                    📋 AI生成跟进计划
                  </button>
                  <button onClick={() => toast.success("报价单已生成！")}
                    className="py-2.5 rounded-lg text-sm font-semibold transition-all"
                    style={{ background: "#112240", color: "#2DC896", border: "1px solid rgba(45,200,150,0.3)" }}>
                    💰 AI生成报价单
                  </button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
