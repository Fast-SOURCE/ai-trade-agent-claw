import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { socialPlatforms, generatedContents, socialStats } from "@/data/demoData";
import { toast } from "sonner";
import { generateSocialPost, isLLMConfigured } from "@/lib/llmService";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const contentTypes = ["图文帖子", "短视频脚本", "产品展示", "客户案例"];
const targetLangs = [
  { code: "en", label: "🇺🇸 English" },
  { code: "es", label: "🇪🇸 Español" },
  { code: "de", label: "🇩🇪 Deutsch" },
  { code: "ar", label: "🇸🇦 العربية" },
];

export default function SocialPage() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["linkedin", "facebook"]);
  const [selectedType, setSelectedType] = useState(0);
  const [selectedLang, setSelectedLang] = useState("en");
  const [generating, setGenerating] = useState(false);
  const [generatedPost, setGeneratedPost] = useState<string | null>(null);
  const [publishingAll, setPublishingAll] = useState(false);
  const [published, setPublished] = useState(false);

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setGeneratedPost(null);
    const mockPosts: Record<string, string> = {
      en: "🌟 Introducing our latest IP68 waterproof LED strip lights — engineered for extreme environments.\n\n✅ IP68 waterproof rating (1.5m depth)\n✅ CE, RoHS, UL certified\n✅ MOQ from 500 meters\n✅ Custom OEM available\n\nDM us for exclusive wholesale pricing!\n\n#LEDLighting #ExportChina #WholesaleLED #B2B",
      es: "💡 Presentamos nuestras últimas tiras LED impermeables IP68.\n\n✅ Clasificación IP68\n✅ Certificaciones CE, RoHS, UL\n✅ MOQ desde 500 metros\n\n#IluminaciónLED #FabricanteChina",
      de: "🌟 Unsere neuesten IP68-wasserdichten LED-Streifen.\n\n✅ IP68 Schutzklasse\n✅ CE, RoHS, UL zertifiziert\n✅ MOQ ab 500 Meter\n\n#LEDBeleuchtung #HerstellerChina",
      ar: "💡 شرائط LED المقاومة للماء IP68\n\n✅ درجة حماية IP68\n✅ شهادات CE وRoHS وUL\n\n#إضاءة_LED",
    };
    if (isLLMConfigured()) {
      const platformName = selectedPlatforms[0] || "LinkedIn";
      const productInfo = "深圳亮光科技LED灯带，IP68防水等级，CE/RoHS/UL认证，MOQ 500米，支持OEM定制，报价$2.8-8.0/米";
      try {
        let streamText = "";
        await generateSocialPost(productInfo, platformName, selectedLang, contentTypes[selectedType], (chunk) => {
          streamText += chunk;
          setGeneratedPost(streamText);
        });
      } catch {
        toast.error("AI API调用失败，已切换演示模式");
        setGeneratedPost(mockPosts[selectedLang] || mockPosts.en);
      }
    } else {
      await new Promise(r => setTimeout(r, 1500));
      setGeneratedPost(mockPosts[selectedLang] || mockPosts.en);
    }
    setGenerating(false);
  };

  const handlePublishAll = () => {
    if (selectedPlatforms.length === 0) {
      toast.error("请至少选择一个发布平台");
      return;
    }
    setPublishingAll(true);
    setTimeout(() => {
      setPublishingAll(false);
      setPublished(true);
      toast.success(`✅ 已成功发布到 ${selectedPlatforms.length} 个平台！`);
    }, 2000);
  };

  return (
    <AppLayout
      title="AI社媒"
      subtitle="AI内容生成 · 多平台发布 · 数据分析"
      badge="Module 03"
      badgeColor="#B464F9"
    >
      <div className="p-6">
        <Tabs defaultValue="create">
          <TabsList className="mb-6" style={{ background: "#0F2040", border: "1px solid rgba(180,100,249,0.15)" }}>
            <TabsTrigger value="create">✨ AI内容创作</TabsTrigger>
            <TabsTrigger value="publish">🚀 多平台发布</TabsTrigger>
            <TabsTrigger value="analytics">📊 数据总览</TabsTrigger>
          </TabsList>

          {/* ── Tab 1: Create ── */}
          <TabsContent value="create">
            <div className="grid grid-cols-3 gap-5">
              <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(180,100,249,0.12)" }}>
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>内容配置</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold mb-2 block" style={{ color: "#8BA8CC" }}>内容类型</label>
                    <div className="grid grid-cols-2 gap-2">
                      {contentTypes.map((t, i) => (
                        <button key={t} onClick={() => setSelectedType(i)}
                          className="text-xs px-3 py-2 rounded-lg text-left transition-all"
                          style={{
                            background: selectedType === i ? "rgba(180,100,249,0.15)" : "#112240",
                            border: `1px solid ${selectedType === i ? "#B464F9" : "rgba(255,255,255,0.05)"}`,
                            color: selectedType === i ? "#B464F9" : "#8BA8CC"
                          }}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-2 block" style={{ color: "#8BA8CC" }}>发布语言</label>
                    <div className="space-y-1.5">
                      {targetLangs.map(l => (
                        <button key={l.code} onClick={() => setSelectedLang(l.code)}
                          className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all"
                          style={{
                            background: selectedLang === l.code ? "rgba(180,100,249,0.12)" : "transparent",
                            border: `1px solid ${selectedLang === l.code ? "#B464F9" : "transparent"}`,
                            color: selectedLang === l.code ? "#B464F9" : "#8BA8CC"
                          }}>{l.label}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-2 block" style={{ color: "#8BA8CC" }}>发布平台</label>
                    <div className="space-y-1.5">
                      {socialPlatforms.map(p => (
                        <button key={p.id} onClick={() => togglePlatform(p.id)}
                          className="w-full flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all"
                          style={{
                            background: selectedPlatforms.includes(p.id) ? `${p.color}15` : "transparent",
                            border: `1px solid ${selectedPlatforms.includes(p.id) ? p.color + "60" : "transparent"}`,
                            color: selectedPlatforms.includes(p.id) ? "#fff" : "#8BA8CC"
                          }}>
                          <span>{p.icon}</span>
                          <span>{p.name}</span>
                          {selectedPlatforms.includes(p.id) && <span className="ml-auto text-xs" style={{ color: "#2DC896" }}>✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button onClick={handleGenerate} disabled={generating}
                    className="w-full py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, #B464F9, #2D7FF9)", color: "#fff" }}>
                    {generating ? "⟳ AI正在创作..." : "✨ AI一键生成内容"}
                  </button>
                </div>
              </div>

              <div className="col-span-2 rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(180,100,249,0.12)" }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>AI生成内容预览</h3>
                  {generatedPost && (
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896" }}>
                      ✓ 已生成
                    </span>
                  )}
                </div>
                {generating && (
                  <div className="flex items-center justify-center h-48">
                    <div className="text-center">
                      <div className="text-4xl mb-3 animate-pulse">✨</div>
                      <div className="text-sm" style={{ color: "#8BA8CC" }}>AI正在基于企业知识库创作内容...</div>
                    </div>
                  </div>
                )}
                {!generating && !generatedPost && (
                  <div className="space-y-4">
                    <div className="text-xs font-semibold mb-2" style={{ color: "#4A6080" }}>历史生成内容</div>
                    {generatedContents.map(c => (
                      <div key={c.id} className="rounded-xl p-4" style={{ background: "#112240", border: "1px solid rgba(255,255,255,0.05)" }}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm">{socialPlatforms.find(p => p.name === c.platform)?.icon}</span>
                          <span className="text-xs font-semibold" style={{ color: "#B464F9" }}>{c.platform}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full ml-auto"
                            style={{ background: "rgba(45,127,249,0.1)", color: "#2D7FF9" }}>{c.type} · {c.lang}</span>
                        </div>
                        <p className="text-sm leading-relaxed" style={{ color: "#8BA8CC" }}>{c.content}</p>
                        <div className="flex items-center gap-4 mt-3 text-xs" style={{ color: "#4A6080" }}>
                          <span>❤️ {c.engagement.likes}</span>
                          <span>💬 {c.engagement.comments}</span>
                          <span>🔄 {c.engagement.shares}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {!generating && generatedPost && (
                  <div>
                    <div className="rounded-xl p-4 mb-4" style={{ background: "#112240", border: "1px solid rgba(180,100,249,0.2)" }}>
                      <div className="flex items-center gap-2 mb-3">
                        {selectedPlatforms.map(pid => {
                          const p = socialPlatforms.find(sp => sp.id === pid);
                          return p ? <span key={pid} className="text-sm">{p.icon}</span> : null;
                        })}
                        <span className="text-xs" style={{ color: "#B464F9" }}>
                          {targetLangs.find(l => l.code === selectedLang)?.label} · {contentTypes[selectedType]}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "#C8D8F0" }}>{generatedPost}</p>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={handleGenerate}
                        className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all"
                        style={{ background: "#112240", color: "#B464F9", border: "1px solid rgba(180,100,249,0.3)" }}>
                        🔄 重新生成
                      </button>
                      <button onClick={() => { toast.success("内容已复制！"); }}
                        className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                        style={{ background: "#B464F9", color: "#fff" }}>
                        📋 复制内容
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 2: Publish ── */}
          <TabsContent value="publish">
            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-2 rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(180,100,249,0.12)" }}>
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>平台账号管理</h3>
                <div className="space-y-3">
                  {socialPlatforms.map(p => (
                    <div key={p.id} className="flex items-center gap-4 rounded-xl px-4 py-3"
                      style={{ background: "#112240", border: "1px solid rgba(255,255,255,0.05)" }}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: `${p.color}20` }}>{p.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{p.name}</span>
                          <span className="text-xs px-1.5 py-0.5 rounded"
                            style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896" }}>
                            {p.accounts}个账号
                          </span>
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: "#4A6080" }}>
                          {p.followers.toLocaleString()} 粉丝 · {p.posts} 帖子
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="flex items-center gap-1.5 text-xs" style={{ color: "#2DC896" }}>
                          <span className="status-dot-green" /> 已连接
                        </div>
                        <button onClick={() => toast.success(`已选择 ${p.name} 发布`)}
                          className="text-xs px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                          style={{ background: `${p.color}20`, color: p.color, border: `1px solid ${p.color}40` }}>
                          发布
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={handlePublishAll} disabled={publishingAll}
                  className="mt-4 w-full py-3 rounded-lg text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-60"
                  style={{ background: published ? "rgba(45,200,150,0.2)" : "linear-gradient(135deg, #B464F9, #2D7FF9)", color: published ? "#2DC896" : "#fff", border: published ? "1px solid #2DC896" : "none" }}>
                  {publishingAll ? "⟳ 正在发布到所有平台..." : published ? "✅ 已成功发布到所有平台" : "🚀 一键发布到所有平台"}
                </button>
              </div>
              <div className="space-y-4">
                <div className="rounded-xl p-4" style={{ background: "#0F2040", border: "1px solid rgba(180,100,249,0.12)" }}>
                  <h4 className="text-sm font-bold text-white mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>发布统计</h4>
                  {[
                    { label: "总账号数", value: "9", color: "#B464F9" },
                    { label: "总粉丝数", value: "32,320", color: "#2D7FF9" },
                    { label: "本月发帖", value: "48", color: "#2DC896" },
                    { label: "本月获客", value: "44", color: "#F5A623" },
                  ].map(s => (
                    <div key={s.label} className="flex items-center justify-between py-2.5"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <span className="text-xs" style={{ color: "#4A6080" }}>{s.label}</span>
                      <span className="text-base font-bold" style={{ color: s.color, fontFamily: "Space Grotesk, sans-serif" }}>{s.value}</span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(180,100,249,0.06)", border: "1px solid rgba(180,100,249,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#B464F9" }}>🛡️ 防封号保障</div>
                  <ul className="text-xs space-y-1.5" style={{ color: "#8BA8CC" }}>
                    <li>• 指纹浏览器环境隔离</li>
                    <li>• 模拟真人操作间隔</li>
                    <li>• 智能发布时间优化</li>
                    <li>• 多账号独立IP管理</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 3: Analytics ── */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(180,100,249,0.12)" }}>
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>本周数据趋势</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={socialStats.weekly}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#112240", border: "1px solid rgba(180,100,249,0.2)", borderRadius: 8, color: "#fff" }} />
                    <Bar dataKey="impressions" fill="#B464F9" radius={[4, 4, 0, 0]} name="曝光量" />
                    <Bar dataKey="clicks" fill="#2D7FF9" radius={[4, 4, 0, 0]} name="点击量" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(180,100,249,0.12)" }}>
                <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>获客转化趋势</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={socialStats.weekly}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#112240", border: "1px solid rgba(180,100,249,0.2)", borderRadius: 8, color: "#fff" }} />
                    <Line type="monotone" dataKey="leads" stroke="#2DC896" strokeWidth={2.5} dot={{ fill: "#2DC896", r: 4 }} name="获客数" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="col-span-2 grid grid-cols-4 gap-4">
                {[
                  { label: "本周总曝光", value: "14,400", change: "+23%", color: "#B464F9" },
                  { label: "本周总点击", value: "1,132", change: "+18%", color: "#2D7FF9" },
                  { label: "本周获客", value: "44", change: "+37%", color: "#2DC896" },
                  { label: "平均互动率", value: "7.8%", change: "+2.1%", color: "#F5A623" },
                ].map(s => (
                  <div key={s.label} className="rounded-xl p-4" style={{ background: "#0F2040", border: `1px solid ${s.color}20` }}>
                    <div className="text-xs mb-1" style={{ color: "#4A6080" }}>{s.label}</div>
                    <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: "Space Grotesk, sans-serif" }}>{s.value}</div>
                    <div className="text-xs mt-1" style={{ color: "#2DC896" }}>↑ {s.change} 较上周</div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
