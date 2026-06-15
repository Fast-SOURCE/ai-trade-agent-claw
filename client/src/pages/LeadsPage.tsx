import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { prospectCustomers, emailFunnelData } from "@/data/demoData";
import { toast } from "sonner";
import { generatePersonalizedEmail, isLLMConfigured } from "@/lib/llmService";
import { exportLeadsToExcel } from "@/lib/exportExcel";
import { FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from "recharts";

const scoreColor = (score: number) => {
  if (score >= 90) return "#2DC896";
  if (score >= 80) return "#2D7FF9";
  if (score >= 70) return "#F5A623";
  return "#F96464";
};

const tagColors: Record<string, { bg: string; color: string }> = {
  "高意向": { bg: "rgba(45,200,150,0.12)", color: "#2DC896" },
  "大客户": { bg: "rgba(180,100,249,0.12)", color: "#B464F9" },
  "新客户": { bg: "rgba(45,127,249,0.12)", color: "#2D7FF9" },
  "中意向": { bg: "rgba(245,166,35,0.12)", color: "#F5A623" },
  "低意向": { bg: "rgba(249,100,100,0.12)", color: "#F96464" },
  "VIP": { bg: "rgba(255,215,0,0.12)", color: "#FFD700" },
};

const emailTemplateContent = `Subject: Exclusive LED Lighting Partnership Opportunity for {Company}

Dear {Name},

I noticed that {Company} has been expanding its lighting product portfolio in the {Country} market — congratulations on your growth!

I'm reaching out from Brightlight Technology, a leading LED manufacturer based in Shenzhen, China. We specialize in:

✅ IP68 waterproof LED strip lights (CE/RoHS/UL certified)
✅ Industrial flood lights & smart dimming systems
✅ Custom OEM/ODM solutions with MOQ from 500m

We've recently partnered with several leading distributors in {Country}, and I believe there's a strong synergy with {Company}'s business.

I'd love to send you our 2026 product catalog and exclusive wholesale pricing. Would you have 15 minutes for a quick call this week?

Best regards,
Zhang Wei | Export Director
Brightlight Technology Co., Ltd.
📱 WhatsApp: +86 138 0000 0000
🌐 www.brightlight-led.com`;

export default function LeadsPage() {
  const [searchQ, setSearchQ] = useState("");
  const [filterScore, setFilterScore] = useState(0);
  const [selectedCustomer, setSelectedCustomer] = useState<typeof prospectCustomers[0] | null>(null);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState<Set<number>>(new Set());
  const [mining, setMining] = useState(false);
  const [miningProgress, setMiningProgress] = useState(0);
  const [customers, setCustomers] = useState(prospectCustomers);

  const filtered = customers.filter(c =>
    (c.company.toLowerCase().includes(searchQ.toLowerCase()) ||
      c.contact.toLowerCase().includes(searchQ.toLowerCase()) ||
      c.country.toLowerCase().includes(searchQ.toLowerCase())) &&
    c.score >= filterScore
  );

  const handleMine = () => {
    setMining(true);
    setMiningProgress(0);
    const interval = setInterval(() => {
      setMiningProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setMining(false);
          const newCustomers = [
            { id: Date.now(), company: "Lux Nordic AB", country: "🇸🇪 Sweden", contact: "Anna Lindqvist", title: "Purchasing Manager", email: "a.lindqvist@luxnordic.se", phone: "+46 8 12345678", score: 87, tags: ["高意向", "新客户"], source: "LinkedIn" },
            { id: Date.now() + 1, company: "EuroLight GmbH", country: "🇦🇹 Austria", contact: "Klaus Weber", title: "Supply Director", email: "k.weber@eurolight.at", phone: "+43 1 9876543", score: 82, tags: ["中意向"], source: "Google" },
          ];
          setCustomers(prev => [...prev, ...newCustomers]);
          toast.success("🎯 AI挖掘完成！新增2个高质量潜在客户");
          return 100;
        }
        return prev + 8;
      });
    }, 200);
  };

  const [aiEmailContent, setAiEmailContent] = useState<string | null>(null);
  const [generatingEmail, setGeneratingEmail] = useState(false);

  const handleGenerateEmail = async (customer: typeof prospectCustomers[0]) => {
    setGeneratingEmail(true);
    setAiEmailContent(null);
    const productInfo = "LED灯带（IP68防水）、LED灯具、工业照明，CE/RoHS/UL认证，MOQ 500米";
    if (isLLMConfigured()) {
      try {
        let streamText = "";
        await generatePersonalizedEmail(
          { company: customer.company, contact: customer.contact, country: customer.country.replace(/^.+\s/, ""), title: customer.title, tags: customer.tags },
          productInfo,
          (chunk) => { streamText += chunk; setAiEmailContent(streamText); }
        );
      } catch {
        toast.error("AI API调用失败，已切换演示模式");
        setAiEmailContent(personalizedEmail);
      }
    } else {
      await new Promise(r => setTimeout(r, 1200));
      setAiEmailContent(personalizedEmail);
    }
    setGeneratingEmail(false);
  };

  const handleSendEmail = (customer: typeof prospectCustomers[0]) => {
    setSendingEmail(true);
    setTimeout(() => {
      setSendingEmail(false);
      setEmailSent(prev => new Set(Array.from(prev).concat(customer.id)));
      toast.success(`✅ AI个性化邮件已发送给 ${customer.contact} (${customer.company})`);
    }, 1500);
  };

  const handleExportLeads = () => {
    exportLeadsToExcel(customers.map(c => ({ ...c })));
    toast.success(`✅ 已导出 ${customers.length} 个客户数据到Excel！`);
  };

  const personalizedEmail = selectedCustomer
    ? emailTemplateContent
      .replace(/{Company}/g, selectedCustomer.company)
      .replace(/{Name}/g, selectedCustomer.contact)
      .replace(/{Country}/g, selectedCustomer.country.replace(/^.+ /, ""))
    : emailTemplateContent;

  return (
    <AppLayout
      title="AI自动获客"
      subtitle="全球客户挖掘 · AI个性化邮件 · WhatsApp触达"
      badge="Module 04"
      badgeColor="#F5A623"
    >
      <div className="p-6">
        <Tabs defaultValue="prospects">
          <TabsList className="mb-6" style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.15)" }}>
            <TabsTrigger value="prospects">🌍 潜在客户库</TabsTrigger>
            <TabsTrigger value="email">📧 AI邮件系统</TabsTrigger>
            <TabsTrigger value="funnel">📊 获客漏斗</TabsTrigger>
          </TabsList>

          {/* ── Tab 1: Prospects ── */}
          <TabsContent value="prospects">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  className="flex-1 rounded-lg px-4 py-2.5 text-sm outline-none"
                  style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.2)", color: "#fff" }}
                  placeholder="搜索公司、联系人、国家..."
                  value={searchQ}
                  onChange={e => setSearchQ(e.target.value)}
                />
                <select
                  className="rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.2)", color: "#8BA8CC" }}
                  value={filterScore}
                  onChange={e => setFilterScore(Number(e.target.value))}
                >
                  <option value={0}>全部评分</option>
                  <option value={80}>80分以上</option>
                  <option value={90}>90分以上</option>
                </select>
                <button onClick={handleMine} disabled={mining}
                  className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60 flex items-center gap-2"
                  style={{ background: "#F5A623", color: "#0A1628" }}>
                  {mining ? `⟳ 挖掘中 ${miningProgress}%` : "🔍 AI挖掘新客户"}
                </button>
              </div>

              {mining && (
                <div className="rounded-lg p-3" style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.2)" }}>
                  <div className="flex items-center justify-between text-xs mb-2" style={{ color: "#F5A623" }}>
                    <span>AI正在从LinkedIn、Google、海关数据挖掘潜在客户...</span>
                    <span>{miningProgress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "rgba(245,166,35,0.15)" }}>
                    <div className="h-1.5 rounded-full transition-all duration-200" style={{ width: `${miningProgress}%`, background: "#F5A623" }} />
                  </div>
                </div>
              )}

              <div className="rounded-xl overflow-hidden" style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.12)" }}>
                <div className="grid text-xs font-semibold px-4 py-3" style={{
                  gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 1fr 1fr",
                  color: "#4A6080", borderBottom: "1px solid rgba(255,255,255,0.05)"
                }}>
                  <span>公司</span><span>联系人</span><span>邮箱</span><span>评分</span><span>标签</span><span>操作</span>
                </div>
                <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  {filtered.map(c => (
                    <div key={c.id}
                      className="grid items-center px-4 py-3 cursor-pointer transition-all hover:bg-white/[0.02]"
                      style={{ gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 1fr 1fr" }}
                      onClick={() => setSelectedCustomer(c)}>
                      <div>
                        <div className="text-sm font-medium text-white">{c.company}</div>
                        <div className="text-xs" style={{ color: "#4A6080" }}>{c.country} · {c.source}</div>
                      </div>
                      <div>
                        <div className="text-sm text-white">{c.contact}</div>
                        <div className="text-xs" style={{ color: "#4A6080" }}>{c.title}</div>
                      </div>
                      <div className="text-xs truncate" style={{ color: "#8BA8CC" }}>{c.email}</div>
                      <div>
                        <span className="text-sm font-bold" style={{ color: scoreColor(c.score), fontFamily: "Space Grotesk, sans-serif" }}>{c.score}</span>
                        <div className="h-1 rounded-full mt-1" style={{ background: "rgba(255,255,255,0.08)", width: 40 }}>
                          <div className="h-1 rounded-full" style={{ width: `${c.score}%`, background: scoreColor(c.score) }} />
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {c.tags.map(t => (
                          <span key={t} className="text-xs px-1.5 py-0.5 rounded"
                            style={{ background: tagColors[t]?.bg || "rgba(255,255,255,0.05)", color: tagColors[t]?.color || "#8BA8CC" }}>
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          onClick={e => { e.stopPropagation(); handleSendEmail(c); }}
                          disabled={sendingEmail || emailSent.has(c.id)}
                          className="text-xs px-2.5 py-1.5 rounded-lg transition-all"
                          style={{
                            background: emailSent.has(c.id) ? "rgba(45,200,150,0.1)" : "rgba(245,166,35,0.12)",
                            color: emailSent.has(c.id) ? "#2DC896" : "#F5A623",
                            border: `1px solid ${emailSent.has(c.id) ? "rgba(45,200,150,0.3)" : "rgba(245,166,35,0.3)"}`
                          }}>
                          {emailSent.has(c.id) ? "✓ 已发" : "📧 发邮件"}
                        </button>
                        <button
                          onClick={e => { e.stopPropagation(); toast.success(`WhatsApp消息已发送给 ${c.contact}`); }}
                          className="text-xs px-2.5 py-1.5 rounded-lg transition-all"
                          style={{ background: "rgba(37,211,102,0.1)", color: "#25D366", border: "1px solid rgba(37,211,102,0.3)" }}>
                          💬
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-xs" style={{ color: "#4A6080" }}>
                  共 {filtered.length} 个潜在客户 · 平均评分 {Math.round(filtered.reduce((s, c) => s + c.score, 0) / filtered.length)}分
                </div>
                <button
                  onClick={handleExportLeads}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "rgba(45,200,150,0.12)", color: "#2DC896", border: "1px solid rgba(45,200,150,0.25)" }}>
                  📥 导出Excel ({customers.length}条)
                </button>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 2: Email ── */}
          <TabsContent value="email">
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.12)" }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>AI个性化邮件</h3>
                  {selectedCustomer && (
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623" }}>
                      已为 {selectedCustomer.company} 个性化
                    </span>
                  )}
                </div>
                {!selectedCustomer && (
                  <div className="rounded-lg p-3 mb-4" style={{ background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.15)" }}>
                    <p className="text-xs" style={{ color: "#F5A623" }}>💡 在"潜在客户库"中点击任意客户，AI将自动个性化邮件内容</p>
                  </div>
                )}
                <div className="rounded-lg p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap overflow-y-auto"
                  style={{ background: "#112240", color: "#C8D8F0", maxHeight: 340, border: "1px solid rgba(255,255,255,0.05)" }}>
                  {aiEmailContent || personalizedEmail}
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => selectedCustomer ? handleGenerateEmail(selectedCustomer) : toast.error("请先选择客户")}
                    disabled={generatingEmail}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all disabled:opacity-60"
                    style={{ background: "rgba(180,100,249,0.15)", color: "#B464F9", border: "1px solid rgba(180,100,249,0.3)" }}>
                    {generatingEmail ? "⟳ AI生成中..." : "✨ AI重新生成"}
                  </button>
                  <button onClick={() => toast.success("邮件模板已复制！")}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all"
                    style={{ background: "#112240", color: "#F5A623", border: "1px solid rgba(245,166,35,0.3)" }}>
                    📋 复制
                  </button>
                  <button
                    onClick={() => selectedCustomer ? handleSendEmail(selectedCustomer) : toast.error("请先选择客户")}
                    disabled={sendingEmail}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "#F5A623", color: "#0A1628" }}>
                    {sendingEmail ? "⟳ 发送中..." : "🚀 立即发送"}
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-xl p-4" style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.12)" }}>
                  <h4 className="text-sm font-bold text-white mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>邮件效果统计</h4>
                  {[
                    { label: "本月发送量", value: "500", color: "#2D7FF9" },
                    { label: "平均打开率", value: "38.5%", color: "#F5A623" },
                    { label: "平均回复率", value: "5.6%", color: "#2DC896" },
                    { label: "转化客户", value: "8", color: "#B464F9" },
                  ].map(s => (
                    <div key={s.label} className="flex items-center justify-between py-2.5"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <span className="text-xs" style={{ color: "#4A6080" }}>{s.label}</span>
                      <span className="text-lg font-bold" style={{ color: s.color, fontFamily: "Space Grotesk, sans-serif" }}>{s.value}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#F5A623" }}>🤖 AI个性化能力</div>
                  <ul className="text-xs space-y-1.5" style={{ color: "#8BA8CC" }}>
                    <li>• 自动填充公司名、联系人、国家</li>
                    <li>• 基于客户行业调整话术</li>
                    <li>• 根据时区优化发送时间</li>
                    <li>• A/B测试自动优化主题行</li>
                    <li>• 自动跟进未回复客户</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 3: Funnel ── */}
          <TabsContent value="funnel">
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.12)" }}>
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>获客漏斗分析</h3>
                <div className="space-y-2">
                  {emailFunnelData.map((stage, i) => {
                    const pct = Math.round((stage.count / emailFunnelData[0].count) * 100);
                    return (
                      <div key={i}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span style={{ color: "#8BA8CC" }}>{stage.stage}</span>
                          <span style={{ color: stage.color, fontFamily: "Space Grotesk, sans-serif" }}>{stage.count} ({pct}%)</span>
                        </div>
                        <div className="h-8 rounded-lg overflow-hidden" style={{ background: "#112240" }}>
                          <div className="h-8 rounded-lg flex items-center px-3 text-xs font-semibold text-white transition-all"
                            style={{ width: `${pct}%`, background: stage.color, minWidth: 60 }}>
                            {stage.count}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(245,166,35,0.12)" }}>
                  <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>渠道来源分布</h3>
                  <div className="space-y-3">
                    {[
                      { source: "LinkedIn", count: 180, pct: 36, color: "#0A66C2" },
                      { source: "Google搜索", count: 145, pct: 29, color: "#4285F4" },
                      { source: "海关数据", count: 100, pct: 20, color: "#F5A623" },
                      { source: "社媒平台", count: 75, pct: 15, color: "#B464F9" },
                    ].map(s => (
                      <div key={s.source}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span style={{ color: "#8BA8CC" }}>{s.source}</span>
                          <span style={{ color: s.color }}>{s.count}人 ({s.pct}%)</span>
                        </div>
                        <div className="h-2 rounded-full" style={{ background: "#112240" }}>
                          <div className="h-2 rounded-full" style={{ width: `${s.pct}%`, background: s.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#F5A623" }}>📊 本月获客ROI</div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "获客成本", value: "¥12/人" },
                      { label: "转化成本", value: "¥750/单" },
                      { label: "平均订单", value: "$45K" },
                      { label: "ROI", value: "6,000%" },
                    ].map(s => (
                      <div key={s.label} className="text-center rounded-lg p-2" style={{ background: "#112240" }}>
                        <div className="text-sm font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{s.value}</div>
                        <div className="text-xs" style={{ color: "#4A6080" }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
