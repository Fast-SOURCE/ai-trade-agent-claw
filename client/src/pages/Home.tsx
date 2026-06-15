import AppLayout from "@/components/AppLayout";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { dashboardStats } from "@/data/demoData";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from "recharts";

const modules = [
  {
    path: "/brain", icon: "🧠", label: "企业AI大脑", color: "#2D7FF9",
    stats: [
      { label: "知识文件", value: dashboardStats.brain.files },
      { label: "知识片段", value: dashboardStats.brain.chunks },
      { label: "AI问答次数", value: dashboardStats.brain.queries.toLocaleString() },
      { label: "支持语言", value: dashboardStats.brain.langs },
    ],
    desc: "知识库已就绪，AI可回答多语言产品问题"
  },
  {
    path: "/site", icon: "🌐", label: "AI独立站", color: "#2DC896",
    stats: [
      { label: "独立站数量", value: dashboardStats.site.sites },
      { label: "总页面数", value: dashboardStats.site.pages },
      { label: "月有机流量", value: dashboardStats.site.traffic.toLocaleString() },
      { label: "排名关键词", value: dashboardStats.site.keywords },
    ],
    desc: "3个多语言站点运行中，SEO流量持续增长"
  },
  {
    path: "/social", icon: "📱", label: "AI社媒", color: "#B464F9",
    stats: [
      { label: "平台账号", value: dashboardStats.social.accounts },
      { label: "累计发帖", value: dashboardStats.social.posts },
      { label: "总粉丝数", value: dashboardStats.social.followers.toLocaleString() },
      { label: "本月获客", value: dashboardStats.social.leads },
    ],
    desc: "5大平台自动运营，AI内容持续产出"
  },
  {
    path: "/leads", icon: "🎯", label: "AI自动获客", color: "#F5A623",
    stats: [
      { label: "挖掘客户", value: dashboardStats.leads.prospects },
      { label: "邮件已开", value: dashboardStats.leads.opened },
      { label: "已回复", value: dashboardStats.leads.replied },
      { label: "已转化", value: dashboardStats.leads.converted },
    ],
    desc: "本月发送500封AI个性化邮件，回复率5.6%"
  },
  {
    path: "/crm", icon: "💼", label: "AI CRM", color: "#F96464",
    stats: [
      { label: "商机数量", value: dashboardStats.crm.opportunities },
      { label: "管道总值", value: dashboardStats.crm.value },
      { label: "成交率", value: dashboardStats.crm.winRate },
      { label: "本月收入", value: dashboardStats.crm.revenue },
    ],
    desc: "48个活跃商机，AI辅助销售跟进"
  },
];

const trendData = [
  { month: "1月", leads: 12, revenue: 28 },
  { month: "2月", leads: 19, revenue: 42 },
  { month: "3月", leads: 28, revenue: 65 },
  { month: "4月", leads: 35, revenue: 88 },
  { month: "5月", leads: 44, revenue: 124 },
];

const activityFeed = [
  { time: "14:32", icon: "🧠", text: "AI大脑回答了客户关于IP68防水等级的英文询问", color: "#2D7FF9" },
  { time: "13:58", icon: "🎯", text: "AI自动发送了28封个性化开发信，打开率38.5%", color: "#F5A623" },
  { time: "13:21", icon: "📱", text: "LinkedIn帖子获得234个赞，45次分享", color: "#B464F9" },
  { time: "12:45", icon: "💼", text: "Nordic Light AS商机评分升至95分，建议立即跟进", color: "#F96464" },
  { time: "11:30", icon: "🌐", text: "独立站关键词 'LED strip lights manufacturer' 排名升至第8位", color: "#2DC896" },
  { time: "10:15", icon: "🎯", text: "Gulf Lighting LLC 通过WhatsApp回复，意向强烈", color: "#F5A623" },
];

const wizardSteps = [
  {
    step: 1, module: "🧠 企业AI大脑", path: "/brain", color: "#2D7FF9",
    action: "上传产品资料，AI自动建立知识库",
    script: "这是我们系统的知识底座。您只需上传产品手册、报价单、公司介绍，AI将自动学习所有内容，并能用任意语言回答客户的问题。",
    tip: "话术提示：「请问贵公司的LED灯带防水等级是多少？」 — 看看AI如何实时回答"
  },
  {
    step: 2, module: "🌐 AI独立站", path: "/site", color: "#2DC896",
    action: "AI基于知识库自动生成多语言营销型独立站",
    script: "基于刚才建立的知识库，AI可以30秒内生成一个包含中英西多语言的完整独立站，内容全部自动填充，无需手动编写。",
    tip: "话术提示：「一个多语言网站以前需要几个月和几万元，现在AI 30秒就能完成」"
  },
  {
    step: 3, module: "📱 AI社媒", path: "/social", color: "#B464F9",
    action: "AI自动创作多语言社媒内容并发布",
    script: "独立站上线后，AI同时开始在LinkedIn、Facebook、Instagram等平台自动运营，每天自动发布多语言内容，吸引海外客户主动来询。",
    tip: "话术提示：「以前一个运营需要一个团队，现在AI一个人就能管理全球所有社媒平台」"
  },
  {
    step: 4, module: "🎯 AI自动获客", path: "/leads", color: "#F5A623",
    action: "AI根据客户画像全球自动拓客并发送个性化邮件",
    script: "社媒带来流量的同时，AI也在主动在全球挖掘目标客户，并根据每个客户的公司背景自动写个性化开发信。",
    tip: "话术提示：「不是群发模板邮件，而是每封邮件都由AI根据对方公司定制，回复率提升300%」"
  },
  {
    step: 5, module: "💼 AI CRM", path: "/crm", color: "#F96464",
    action: "精准商机库、客户确认、销售管道可视化",
    script: "最后，所有有意向的客户都会汇聚到CRM精准商机库。AI对每个商机进行评分，让销售团队优先跟进最高价値商机。",
    tip: "话术提示：「这是我们的全链路闭环——从知识库到成交，全程 AI自动化，一个人可以完成以前10个人的工作量」"
  },
];

export default function Home() {
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(0);
  const [, navigate] = useLocation();
  const currentStep = wizardSteps[wizardStep];

  const handleWizardNext = () => {
    if (wizardStep < wizardSteps.length - 1) setWizardStep(s => s + 1);
    else { setShowWizard(false); setWizardStep(0); }
  };

  return (
    <AppLayout
      title="控制台总览"
      subtitle="外贸AI Claw · 五大模块实时数据"
      badge="MVP演示"
    >
      {/* Demo Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}>
          <div className="rounded-2xl p-8 w-full max-w-lg mx-4" style={{ background: "#0A1628", border: `2px solid ${currentStep.color}40` }}>
            {/* Progress */}
            <div className="flex items-center gap-2 mb-6">
              {wizardSteps.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                    style={{
                      background: i < wizardStep ? "#2DC896" : i === wizardStep ? currentStep.color : "#0F2040",
                      color: i <= wizardStep ? "#fff" : "#4A6080",
                      border: `1px solid ${i === wizardStep ? currentStep.color : "rgba(255,255,255,0.1)"}`
                    }}>
                    {i < wizardStep ? "✓" : s.step}
                  </div>
                  {i < wizardSteps.length - 1 && (
                    <div className="w-8 h-0.5 rounded" style={{ background: i < wizardStep ? "#2DC896" : "rgba(255,255,255,0.1)" }} />
                  )}
                </div>
              ))}
            </div>
            {/* Module header */}
            <div className="mb-4">
              <div className="text-xs font-semibold mb-1" style={{ color: currentStep.color }}>STEP {currentStep.step} / 5</div>
              <h2 className="text-xl font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{currentStep.module}</h2>
              <p className="text-sm mt-1" style={{ color: "#8BA8CC" }}>{currentStep.action}</p>
            </div>
            {/* Script */}
            <div className="rounded-xl p-4 mb-4" style={{ background: "#0F2040", border: `1px solid ${currentStep.color}20` }}>
              <div className="text-xs font-semibold mb-2" style={{ color: currentStep.color }}>🎤 演示话术</div>
              <p className="text-sm leading-relaxed" style={{ color: "#C8D8F0" }}>{currentStep.script}</p>
            </div>
            {/* Tip */}
            <div className="rounded-xl p-3 mb-6" style={{ background: "rgba(245,166,35,0.06)", border: "1px solid rgba(245,166,35,0.2)" }}>
              <p className="text-xs" style={{ color: "#F5A623" }}>💡 {currentStep.tip}</p>
            </div>
            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={() => { setShowWizard(false); setWizardStep(0); }}
                className="px-4 py-2.5 rounded-lg text-sm transition-all"
                style={{ background: "#0F2040", color: "#4A6080", border: "1px solid rgba(255,255,255,0.1)" }}>
                关闭
              </button>
              <button onClick={() => navigate(currentStep.path)}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                style={{ background: currentStep.color, color: "#fff" }}>
                🚀 进入{currentStep.module}演示
              </button>
              <button onClick={handleWizardNext}
                className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-all"
                style={{ background: "rgba(255,255,255,0.06)", color: "#8BA8CC", border: "1px solid rgba(255,255,255,0.1)" }}>
                {wizardStep < 4 ? "下一步 →" : "完成 ✓"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 space-y-6">
        {/* Demo Wizard Banner */}
        <div className="rounded-xl p-4 flex items-center justify-between"
          style={{ background: "linear-gradient(135deg, rgba(45,127,249,0.12) 0%, rgba(180,100,249,0.08) 100%)", border: "1px solid rgba(45,127,249,0.25)" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: "rgba(45,127,249,0.15)" }}>
              🎞️
            </div>
            <div>
              <div className="text-sm font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>演示引导向导</div>
              <div className="text-xs mt-0.5" style={{ color: "#8BA8CC" }}>按顺序引导客户体验完整的「知识库→建站→社媒→获客→CRM成交」全链路，配合话术提示让演示更有说服力</div>
            </div>
          </div>
          <button
            onClick={() => { setWizardStep(0); setShowWizard(true); }}
            className="px-5 py-2.5 rounded-lg text-sm font-bold transition-all hover:opacity-90 flex items-center gap-2"
            style={{ background: "#2D7FF9", color: "#fff" }}>
            ▶️ 开始演示
          </button>
        </div>

        {/* Hero stats row */}
        <div className="grid grid-cols-5 gap-4">
          {modules.map((mod) => (
            <Link key={mod.path} href={mod.path}>
              <div
                className="rounded-xl p-4 cursor-pointer transition-all hover:scale-[1.02]"
                style={{
                  background: "#0F2040",
                  border: `1px solid ${mod.color}25`,
                  borderTop: `3px solid ${mod.color}`,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">{mod.icon}</span>
                  <span className="text-xs font-semibold" style={{ color: mod.color, fontFamily: "Space Grotesk, sans-serif" }}>
                    {mod.label}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {mod.stats.slice(0, 2).map((s) => (
                    <div key={s.label}>
                      <div className="text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{s.value}</div>
                      <div className="text-xs" style={{ color: "#4A6080" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs" style={{ color: "#4A6080" }}>{mod.desc}</div>
              </div>
            </Link>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-3 gap-4">
          {/* Trend chart */}
          <div className="col-span-2 rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-white text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>获客与收入趋势</h3>
                <p className="text-xs mt-0.5" style={{ color: "#4A6080" }}>2026年1月 - 5月</p>
              </div>
              <div className="flex gap-4 text-xs" style={{ color: "#4A6080" }}>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />获客数</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full inline-block" style={{ background: "#2DC896" }} />收入(万)</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D7FF9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2D7FF9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2DC896" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2DC896" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#112240", border: "1px solid rgba(45,127,249,0.2)", borderRadius: 8, color: "#fff" }}
                />
                <Area type="monotone" dataKey="leads" stroke="#2D7FF9" strokeWidth={2} fill="url(#colorLeads)" name="获客数" />
                <Area type="monotone" dataKey="revenue" stroke="#2DC896" strokeWidth={2} fill="url(#colorRevenue)" name="收入(万)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Activity feed */}
          <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
            <h3 className="font-bold text-white text-sm mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              实时动态
              <span className="ml-2 text-xs font-normal" style={{ color: "#4A6080" }}>今日</span>
            </h3>
            <div className="space-y-3">
              {activityFeed.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ background: `${item.color}15` }}>
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs leading-relaxed" style={{ color: "#8BA8CC" }}>{item.text}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#2D5070" }}>{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Module quick access */}
        <div className="grid grid-cols-5 gap-3">
          {modules.map((mod) => (
            <Link key={mod.path} href={mod.path}>
              <div
                className="rounded-xl p-4 cursor-pointer transition-all hover:scale-[1.02] flex items-center gap-3"
                style={{
                  background: "#0F2040",
                  border: `1px solid ${mod.color}20`,
                }}
              >
                <span className="text-2xl">{mod.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{mod.label}</div>
                  <div className="text-xs mt-0.5" style={{ color: mod.color }}>进入演示 →</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
