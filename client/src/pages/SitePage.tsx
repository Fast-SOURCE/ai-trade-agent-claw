import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { websiteTemplates, websiteLanguages, seoData } from "@/data/demoData";
import { toast } from "sonner";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from "recharts";

const steps = ["输入企业信息", "选择风格模板", "AI生成站点", "多语言发布"];

export default function SitePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [selectedLang, setSelectedLang] = useState("en");
  const [formData, setFormData] = useState({
    company: "深圳光明科技有限公司",
    products: "LED灯具、LED灯带、工业照明",
    market: "欧美、中东、澳洲",
    style: "现代科技风"
  });

  const handleGenerate = () => {
    setGenerating(true);
    let step = 1;
    const interval = setInterval(() => {
      setCurrentStep(step);
      step++;
      if (step > 3) {
        clearInterval(interval);
        setGenerating(false);
        setGenerated(true);
        toast.success("🎉 多语言独立站生成成功！6种语言版本已就绪");
      }
    }, 900);
  };

  const websitePages = [
    { name: "首页", path: "/", status: "published" },
    { name: "产品中心", path: "/products", status: "published" },
    { name: "关于我们", path: "/about", status: "published" },
    { name: "博客", path: "/blog", status: "published" },
    { name: "联系我们", path: "/contact", status: "published" },
  ];

  return (
    <AppLayout
      title="AI独立站"
      subtitle="30秒建站 · 多语言 · SEO/GEO自动优化"
      badge="Module 02"
      badgeColor="#2DC896"
    >
      <div className="p-6">
        <Tabs defaultValue="builder">
          <TabsList className="mb-6" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.15)" }}>
            <TabsTrigger value="builder">🏗️ AI建站向导</TabsTrigger>
            <TabsTrigger value="preview">👁️ 多语言预览</TabsTrigger>
            <TabsTrigger value="seo">📈 SEO/GEO报表</TabsTrigger>
          </TabsList>

          {/* ── Tab 1: Builder ── */}
          <TabsContent value="builder">
            {/* Progress steps */}
            <div className="flex items-center gap-0 mb-6">
              {steps.map((step, i) => (
                <div key={i} className="flex items-center flex-1">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: i <= currentStep ? "#2DC896" : "#112240",
                        color: i <= currentStep ? "#fff" : "#4A6080",
                        border: i === currentStep ? "2px solid #2DC896" : "1px solid rgba(255,255,255,0.05)"
                      }}>
                      {i < currentStep ? "✓" : i + 1}
                    </div>
                    <span className="text-xs font-medium" style={{ color: i <= currentStep ? "#2DC896" : "#4A6080" }}>{step}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="flex-1 h-px mx-3" style={{ background: i < currentStep ? "#2DC896" : "rgba(255,255,255,0.08)" }} />
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-5">
              {/* Form */}
              <div className="col-span-2 rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.12)" }}>
                {!generated ? (
                  <>
                    <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>企业信息配置</h3>
                    <div className="space-y-4">
                      {[
                        { label: "公司名称", key: "company", placeholder: "深圳光明科技有限公司" },
                        { label: "主营产品", key: "products", placeholder: "LED灯具、LED灯带..." },
                        { label: "目标市场", key: "market", placeholder: "欧美、中东、澳洲..." },
                      ].map(f => (
                        <div key={f.key}>
                          <label className="text-xs font-semibold mb-1.5 block" style={{ color: "#8BA8CC" }}>{f.label}</label>
                          <input
                            className="w-full rounded-lg px-4 py-2.5 text-sm outline-none"
                            style={{ background: "#112240", border: "1px solid rgba(45,200,150,0.2)", color: "#fff" }}
                            value={(formData as any)[f.key]}
                            onChange={e => setFormData(prev => ({ ...prev, [f.key]: e.target.value }))}
                          />
                        </div>
                      ))}
                      <div>
                        <label className="text-xs font-semibold mb-2 block" style={{ color: "#8BA8CC" }}>选择风格模板</label>
                        <div className="grid grid-cols-4 gap-2">
                          {websiteTemplates.map((t, i) => (
                            <div key={t.id} onClick={() => setSelectedTemplate(i)}
                              className="rounded-lg overflow-hidden cursor-pointer transition-all"
                              style={{ border: selectedTemplate === i ? "2px solid #2DC896" : "1px solid rgba(255,255,255,0.08)" }}>
                              <div className={`h-14 ${t.preview}`} />
                              <div className="px-2 py-1.5 text-center">
                                <div className="text-xs font-medium" style={{ color: selectedTemplate === i ? "#2DC896" : "#8BA8CC" }}>{t.name}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleGenerate}
                      disabled={generating}
                      className="mt-5 w-full py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-60"
                      style={{ background: "linear-gradient(135deg, #2DC896, #2D7FF9)", color: "#fff" }}>
                      {generating ? "⟳ AI正在生成独立站..." : "🚀 30秒生成多语言独立站"}
                    </button>
                  </>
                ) : (
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                        style={{ background: "rgba(45,200,150,0.15)" }}>✅</div>
                      <div>
                        <div className="font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>独立站生成成功！</div>
                        <div className="text-xs" style={{ color: "#4A6080" }}>6种语言版本已发布，SEO优化已启动</div>
                      </div>
                    </div>
                    <div className="rounded-lg overflow-hidden mb-4" style={{ border: "1px solid rgba(45,200,150,0.2)" }}>
                      <div className="flex items-center gap-2 px-4 py-2" style={{ background: "#162B50" }}>
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                        </div>
                        <div className="flex-1 rounded px-3 py-0.5 text-xs" style={{ background: "#0F2040", color: "#4A6080" }}>
                          https://brightlight-led.com
                        </div>
                      </div>
                      <div className="p-5" style={{ background: "#0D1B2E" }}>
                        <div className="text-center py-4">
                          <div className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                            Brightlight Technology
                          </div>
                          <div className="text-sm mb-3" style={{ color: "#4A6080" }}>Premium LED Lighting Manufacturer · China</div>
                          <div className="flex justify-center gap-2">
                            {["Products", "About", "Blog", "Contact"].map(p => (
                              <span key={p} className="text-xs px-3 py-1 rounded" style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896" }}>{p}</span>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3 mt-3">
                          {["LED Strip Lights", "Industrial LED", "Smart Lighting"].map(p => (
                            <div key={p} className="rounded-lg p-3 text-center" style={{ background: "#112240" }}>
                              <div className="text-2xl mb-1">💡</div>
                              <div className="text-xs text-white font-medium">{p}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-5 gap-2">
                      {websitePages.map(p => (
                        <div key={p.name} className="rounded-lg px-3 py-2 text-center"
                          style={{ background: "#112240", border: "1px solid rgba(45,200,150,0.15)" }}>
                          <div className="text-xs font-medium text-white">{p.name}</div>
                          <div className="text-xs mt-0.5" style={{ color: "#2DC896" }}>✓ 已发布</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Side info */}
              <div className="space-y-4">
                <div className="rounded-xl p-4" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.12)" }}>
                  <h4 className="text-sm font-bold text-white mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>生成语言版本</h4>
                  <div className="space-y-2">
                    {websiteLanguages.map(l => (
                      <div key={l.code} className="flex items-center justify-between text-sm">
                        <span style={{ color: "#8BA8CC" }}>{l.flag} {l.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            background: l.status === "generated" ? "rgba(45,200,150,0.1)" : "rgba(245,166,35,0.1)",
                            color: l.status === "generated" ? "#2DC896" : "#F5A623"
                          }}>
                          {l.status === "generated" ? "✓ 已生成" : "⟳ 生成中"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(45,200,150,0.06)", border: "1px solid rgba(45,200,150,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#2DC896" }}>🎯 演示亮点</div>
                  <ul className="text-xs space-y-1.5" style={{ color: "#8BA8CC" }}>
                    <li>• 30秒生成完整多语言站</li>
                    <li>• 自动SEO优化与GEO收录</li>
                    <li>• AI自动写博客引流</li>
                    <li>• 支持阿拉伯语RTL布局</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 2: Preview ── */}
          <TabsContent value="preview">
            <div className="grid grid-cols-4 gap-4">
              <div className="rounded-xl p-4" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.12)" }}>
                <h4 className="text-sm font-bold text-white mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>语言版本</h4>
                <div className="space-y-1.5">
                  {websiteLanguages.map(l => (
                    <button key={l.code}
                      onClick={() => setSelectedLang(l.code)}
                      className="w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-all"
                      style={{
                        background: selectedLang === l.code ? "rgba(45,200,150,0.12)" : "transparent",
                        border: `1px solid ${selectedLang === l.code ? "#2DC896" : "transparent"}`,
                        color: selectedLang === l.code ? "#2DC896" : "#8BA8CC"
                      }}>
                      <span>{l.flag}</span><span>{l.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="col-span-3 rounded-xl overflow-hidden" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.12)" }}>
                <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "#112240", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 rounded px-3 py-1 text-xs" style={{ background: "#0F2040", color: "#4A6080" }}>
                    https://brightlight-led.com/{selectedLang === "en" ? "" : selectedLang}
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896" }}>
                    {websiteLanguages.find(l => l.code === selectedLang)?.flag} {websiteLanguages.find(l => l.code === selectedLang)?.name}
                  </span>
                </div>
                <div className="p-6" style={{ background: "#0D1B2E", minHeight: 360 }}>
                  {selectedLang === "en" && (
                    <div>
                      <div className="text-center mb-6">
                        <div className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                          Premium LED Lighting Solutions
                        </div>
                        <div className="text-sm mb-4" style={{ color: "#4A6080" }}>
                          Direct Manufacturer · CE/RoHS/UL Certified · MOQ 500m
                        </div>
                        <div className="flex justify-center gap-3">
                          <button className="px-5 py-2 rounded-lg text-sm font-semibold" style={{ background: "#2DC896", color: "#fff" }}>Get Quote</button>
                          <button className="px-5 py-2 rounded-lg text-sm font-semibold" style={{ background: "transparent", border: "1px solid #2DC896", color: "#2DC896" }}>View Catalog</button>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {["LED Strip Lights", "Industrial Flood", "Smart Dimmer"].map(p => (
                          <div key={p} className="rounded-xl p-4 text-center" style={{ background: "#112240" }}>
                            <div className="text-3xl mb-2">💡</div>
                            <div className="text-sm font-semibold text-white">{p}</div>
                            <div className="text-xs mt-1" style={{ color: "#4A6080" }}>IP68 · CE Certified</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedLang === "es" && (
                    <div>
                      <div className="text-center mb-6">
                        <div className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                          Soluciones de Iluminación LED Premium
                        </div>
                        <div className="text-sm mb-4" style={{ color: "#4A6080" }}>
                          Fabricante Directo · Certificado CE/RoHS/UL · MOQ 500m
                        </div>
                        <div className="flex justify-center gap-3">
                          <button className="px-5 py-2 rounded-lg text-sm font-semibold" style={{ background: "#2DC896", color: "#fff" }}>Obtener Cotización</button>
                          <button className="px-5 py-2 rounded-lg text-sm font-semibold" style={{ background: "transparent", border: "1px solid #2DC896", color: "#2DC896" }}>Ver Catálogo</button>
                        </div>
                      </div>
                    </div>
                  )}
                  {selectedLang === "ar" && (
                    <div dir="rtl">
                      <div className="text-center mb-6">
                        <div className="text-3xl font-bold text-white mb-2">حلول إضاءة LED المتميزة</div>
                        <div className="text-sm mb-4" style={{ color: "#4A6080" }}>مصنع مباشر · شهادات CE/RoHS/UL · الحد الأدنى للطلب 500م</div>
                        <div className="flex justify-center gap-3">
                          <button className="px-5 py-2 rounded-lg text-sm font-semibold" style={{ background: "#2DC896", color: "#fff" }}>احصل على عرض سعر</button>
                        </div>
                      </div>
                    </div>
                  )}
                  {!["en", "es", "ar"].includes(selectedLang) && (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-3">{websiteLanguages.find(l => l.code === selectedLang)?.flag}</div>
                      <div className="text-lg font-bold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                        {websiteLanguages.find(l => l.code === selectedLang)?.name} 版本
                      </div>
                      <div className="text-sm" style={{ color: "#4A6080" }}>AI已自动生成完整{websiteLanguages.find(l => l.code === selectedLang)?.name}版本，包含产品页、博客、联系页面</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 3: SEO/GEO ── */}
          <TabsContent value="seo">
            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-2 space-y-5">
                <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.12)" }}>
                  <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>有机流量增长趋势</h3>
                  <ResponsiveContainer width="100%" height={160}>
                    <AreaChart data={seoData.traffic}>
                      <defs>
                        <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2DC896" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#2DC896" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#4A6080", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: "#112240", border: "1px solid rgba(45,200,150,0.2)", borderRadius: 8, color: "#fff" }} />
                      <Area type="monotone" dataKey="organic" stroke="#2DC896" strokeWidth={2} fill="url(#colorTraffic)" name="有机流量" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.12)" }}>
                  <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>关键词排名追踪</h3>
                  <div className="space-y-2">
                    <div className="grid grid-cols-4 gap-4 text-xs font-semibold px-3 py-2" style={{ color: "#4A6080" }}>
                      <span>关键词</span><span className="text-right">月搜索量</span><span className="text-right">难度</span><span className="text-right">当前排名</span>
                    </div>
                    {seoData.keywords.map((kw, i) => (
                      <div key={i} className="grid grid-cols-4 gap-4 rounded-lg px-3 py-2.5 text-sm"
                        style={{ background: "#112240", border: "1px solid rgba(255,255,255,0.04)" }}>
                        <span className="text-white truncate">{kw.kw}</span>
                        <span className="text-right" style={{ color: "#8BA8CC" }}>{kw.volume.toLocaleString()}</span>
                        <span className="text-right">
                          <span className="px-2 py-0.5 rounded text-xs"
                            style={{
                              background: kw.difficulty < 40 ? "rgba(45,200,150,0.1)" : "rgba(245,166,35,0.1)",
                              color: kw.difficulty < 40 ? "#2DC896" : "#F5A623"
                            }}>{kw.difficulty}</span>
                        </span>
                        <span className="text-right font-bold" style={{ color: kw.rank <= 10 ? "#2DC896" : "#F5A623", fontFamily: "Space Grotesk, sans-serif" }}>
                          #{kw.rank}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-xl p-4" style={{ background: "#0F2040", border: "1px solid rgba(45,200,150,0.12)" }}>
                  <h4 className="text-sm font-bold text-white mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>GEO收录状态</h4>
                  <div className="space-y-2.5">
                    {seoData.geoListings.map((g, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div>
                          <div className="text-xs font-medium text-white">{g.platform}</div>
                          <div className="text-xs" style={{ color: "#4A6080" }}>{g.queries > 0 ? `${g.queries}次引用` : "等待收录"}</div>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            background: g.status === "indexed" ? "rgba(45,200,150,0.1)" : "rgba(245,166,35,0.1)",
                            color: g.status === "indexed" ? "#2DC896" : "#F5A623"
                          }}>
                          {g.status === "indexed" ? "✓ 已收录" : "⟳ 待收录"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(45,200,150,0.06)", border: "1px solid rgba(45,200,150,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#2DC896" }}>🌟 GEO独家优势</div>
                  <p className="text-xs leading-relaxed" style={{ color: "#8BA8CC" }}>
                    GEO（生成式引擎优化）是市场独一无二的功能，让您的产品出现在ChatGPT、Perplexity等AI搜索引擎的答案中，抢占下一代搜索流量。
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
