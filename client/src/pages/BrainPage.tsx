import { useState, useRef } from "react";
import AppLayout from "@/components/AppLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { knowledgeFiles, aiQAHistory, aiBusinessCard } from "@/data/demoData";
import { toast } from "sonner";
import { askKnowledgeBase, isLLMConfigured } from "@/lib/llmService";

const fileTypeColors: Record<string, string> = {
  pdf: "#F96464", doc: "#2D7FF9", xlsx: "#2DC896", img: "#F5A623", default: "#B464F9"
};
const fileTypeIcons: Record<string, string> = {
  pdf: "📄", doc: "📝", xlsx: "📊", img: "🖼️", default: "📁"
};

const demoAnswers: Record<string, string> = {
  "防水": "根据产品规格书，贵司LED灯具系列最高防水等级为 **IP68**，适用于水下1.5米深度持续浸泡环境。具体型号：LED-Pro系列（IP68）、LED-Standard系列（IP65）。\n\n📎 来源：产品规格书_LED灯具.xlsx · 第3页",
  "moq": "According to our product catalog, the minimum order quantity (MOQ) for LED strip lights is **500 meters** per order. For custom specifications or OEM orders, the MOQ is 1,000 meters. We offer competitive pricing for orders above 5,000 meters.\n\n📎 Source: 产品目录_2026.pdf · Page 12",
  "证书": "贵司目前持有以下出口认证：\n- **CE认证**（欧盟市场，有效期至2027年）\n- **RoHS认证**（有害物质限制）\n- **UL认证**（北美市场）\n- **SAA认证**（澳大利亚市场）\n\n📎 来源：出口资质证书.jpg",
  "价格": "根据产品目录，LED灯带系列报价如下：\n- **标准系列**：$2.8-4.5/米（500米起订）\n- **Pro系列**（IP68）：$5.2-8.0/米（500米起订）\n- **工业系列**：$12-28/套（50套起订）\n\n价格含FOB深圳，不含运费。\n\n📎 来源：产品目录_2026.pdf · 第8页",
};

function getAIAnswer(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("防水") || q.includes("ip")) return demoAnswers["防水"];
  if (q.includes("moq") || q.includes("起订") || q.includes("minimum")) return demoAnswers["moq"];
  if (q.includes("证书") || q.includes("认证") || q.includes("certif")) return demoAnswers["证书"];
  if (q.includes("价格") || q.includes("报价") || q.includes("price")) return demoAnswers["价格"];
  return `根据企业知识库检索，关于"${question}"的信息如下：\n\n贵司LED灯具产品线涵盖标准系列、Pro系列和工业系列，均通过CE、RoHS国际认证。如需更详细的技术参数或商务信息，建议查阅《产品目录_2026.pdf》或联系销售团队。\n\n📎 来源：公司介绍_中英双语.docx`;
}

export default function BrainPage() {
  const [files, setFiles] = useState(knowledgeFiles);
  const [qaHistory, setQaHistory] = useState(aiQAHistory);
  const [inputQ, setInputQ] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLang, setSelectedLang] = useState("zh");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAsk = async () => {
    if (!inputQ.trim()) return;
    const question = inputQ;
    setInputQ("");
    setIsTyping(true);
    const newQ = {
      id: Date.now(), question, answer: "", lang: "zh",
      sources: ["知识库"], time: new Date().toLocaleTimeString("zh", { hour: "2-digit", minute: "2-digit" })
    };
    setQaHistory(prev => [...prev, newQ]);

    if (isLLMConfigured()) {
      // Real LLM streaming
      const knowledgeContext = `企业名称：深圳亮光科技有限公司\n主营产品：LED灯带（IP65/IP68防水）、LED灯具、工业照明、智能照明\n防水等级：IP68（水下1.5米）、IP65（防尘防水）\nMOQ：LED灯带500米起，工业灯具50套起\n认证：CE、RoHS、UL、SAA\n报价：标准系列$2.8-4.5/米，Pro系列$5.2-8.0/米\n交货期：样品7天，批量30-45天\n付款方式：T/T 30%定金，70%见提单\n联系人：张伟，外贸总监，zhang.wei@brightlight-led.com`;
      try {
        let streamText = "";
        await askKnowledgeBase(question, knowledgeContext, (chunk) => {
          streamText += chunk;
          setQaHistory(prev => prev.map(q => q.id === newQ.id ? { ...q, answer: streamText } : q));
        });
      } catch (e) {
        const fallback = getAIAnswer(question);
        setQaHistory(prev => prev.map(q => q.id === newQ.id ? { ...q, answer: fallback + "\n\n⚠️ AI API调用失败，已切换演示模式" } : q));
        toast.error("AI API调用失败，请检查设置页的API Key配置");
      }
    } else {
      // Demo mock
      setTimeout(() => {
        const answer = getAIAnswer(question);
        setQaHistory(prev => prev.map(q => q.id === newQ.id ? { ...q, answer } : q));
      }, 1200);
    }
    setIsTyping(false);
  };

  const handleUpload = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev === null || prev >= 100) {
          clearInterval(interval);
          setFiles(f => [...f, {
            id: Date.now(), name: "新产品手册_2026.pdf", size: "1.8 MB",
            type: "pdf", status: "indexed", chunks: 72, uploadTime: "2026-05-24"
          }]);
          toast.success("文件上传成功，AI已完成知识提取！");
          setTimeout(() => setUploadProgress(null), 500);
          return 100;
        }
        return prev + 12;
      });
    }, 200);
  };

  const cardLangs = [
    { code: "zh", label: "中文", flag: "🇨🇳" },
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "de", label: "Deutsch", flag: "🇩🇪" },
  ];

  const cardTranslations: Record<string, { title: string; products: string; contact: string }> = {
    zh: { title: "外贸总监", products: "LED灯具 · LED灯带 · 工业照明 · 智能照明", contact: "联系我们" },
    en: { title: "Export Director", products: "LED Fixtures · LED Strips · Industrial · Smart Lighting", contact: "Contact Us" },
    es: { title: "Director de Exportación", products: "Luminarias LED · Tiras LED · Industrial · Iluminación Inteligente", contact: "Contáctenos" },
    de: { title: "Exportdirektor", products: "LED-Leuchten · LED-Streifen · Industrie · Smart Lighting", contact: "Kontaktieren Sie uns" },
  };

  return (
    <AppLayout
      title="企业AI大脑"
      subtitle="知识库管理 · AI问答 · 多语言名片"
      badge="Module 01"
      badgeColor="#2D7FF9"
    >
      <div className="p-6">
        <Tabs defaultValue="knowledge">
          <TabsList className="mb-6" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.15)" }}>
            <TabsTrigger value="knowledge">📚 知识库管理</TabsTrigger>
            <TabsTrigger value="qa">💬 AI多语言问答</TabsTrigger>
            <TabsTrigger value="card">🪪 AI名片生成</TabsTrigger>
          </TabsList>

          {/* ── Tab 1: Knowledge Base ── */}
          <TabsContent value="knowledge">
            <div className="grid grid-cols-3 gap-5">
              {/* File list */}
              <div className="col-span-2 rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>知识文件库</h3>
                  <div className="flex gap-2">
                    <input ref={fileInputRef} type="file" className="hidden" />
                    <button
                      onClick={handleUpload}
                      className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-all hover:opacity-90"
                      style={{ background: "#2D7FF9", color: "#fff" }}
                    >
                      + 上传文件
                    </button>
                  </div>
                </div>

                {uploadProgress !== null && (
                  <div className="mb-4 rounded-lg p-3" style={{ background: "rgba(45,127,249,0.08)", border: "1px solid rgba(45,127,249,0.2)" }}>
                    <div className="flex items-center justify-between text-xs mb-2" style={{ color: "#8BA8CC" }}>
                      <span>AI正在提取知识...</span>
                      <span style={{ color: "#2D7FF9" }}>{uploadProgress}%</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: "rgba(45,127,249,0.15)" }}>
                      <div className="h-1.5 rounded-full transition-all duration-200" style={{ width: `${uploadProgress}%`, background: "#2D7FF9" }} />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  {files.map((file) => {
                    const color = fileTypeColors[file.type] || fileTypeColors.default;
                    const icon = fileTypeIcons[file.type] || fileTypeIcons.default;
                    return (
                      <div key={file.id} className="flex items-center gap-3 rounded-lg px-4 py-3"
                        style={{ background: "#112240", border: "1px solid rgba(255,255,255,0.05)" }}>
                        <span className="text-lg">{icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-white truncate">{file.name}</div>
                          <div className="text-xs mt-0.5" style={{ color: "#4A6080" }}>{file.size} · {file.uploadTime}</div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          {file.status === "indexed" ? (
                            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896" }}>
                              ✓ 已索引 {file.chunks}片段
                            </span>
                          ) : (
                            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623" }}>
                              ⟳ 索引中...
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stats panel */}
              <div className="space-y-4">
                <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
                  <h4 className="text-sm font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>知识库统计</h4>
                  {[
                    { label: "总文件数", value: files.length, color: "#2D7FF9" },
                    { label: "知识片段", value: files.reduce((s, f) => s + f.chunks, 0), color: "#2DC896" },
                    { label: "支持格式", value: "PDF/Word/Excel/图片", color: "#B464F9", small: true },
                    { label: "支持语言", value: "6种语言", color: "#F5A623", small: true },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between py-2.5"
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <span className="text-xs" style={{ color: "#4A6080" }}>{s.label}</span>
                      <span className={s.small ? "text-xs font-semibold" : "text-lg font-bold"} style={{ color: s.color, fontFamily: "Space Grotesk, sans-serif" }}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(45,127,249,0.06)", border: "1px solid rgba(45,127,249,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#2D7FF9" }}>💡 演示提示</div>
                  <p className="text-xs leading-relaxed" style={{ color: "#8BA8CC" }}>
                    上传产品资料后，AI自动提取知识片段，支持多语言问答。点击"AI多语言问答"标签体验实时问答效果。
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 2: AI Q&A ── */}
          <TabsContent value="qa">
            <div className="grid grid-cols-3 gap-5">
              <div className="col-span-2 rounded-xl flex flex-col" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)", height: 520 }}>
                <div className="flex items-center gap-3 px-5 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span className="text-base">🤖</span>
                  <span className="text-sm font-semibold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>AI产品专家</span>
                  <span className="ai-badge ml-1">基于企业知识库</span>
                  <div className="ml-auto flex items-center gap-1.5 text-xs" style={{ color: "#2DC896" }}>
                    <span className="status-dot-green" /> 在线
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                      style={{ background: "linear-gradient(135deg,#2D7FF9,#B464F9)" }}>🤖</div>
                    <div className="rounded-xl rounded-tl-none px-4 py-3 max-w-md text-sm" style={{ background: "#162B50", color: "#C8D8F0" }}>
                      您好！我是基于企业知识库的AI产品专家，可以用中文、英文、西班牙文等多种语言回答关于产品规格、认证、报价等问题。请问有什么可以帮您？
                    </div>
                  </div>
                  {qaHistory.map((item) => (
                    <div key={item.id} className="space-y-3">
                      <div className="flex justify-end gap-3">
                        <div className="rounded-xl rounded-tr-none px-4 py-3 max-w-md text-sm" style={{ background: "#2D7FF9", color: "#fff" }}>
                          {item.question}
                        </div>
                        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                          style={{ background: "#2D7FF9", color: "#fff" }}>U</div>
                      </div>
                      {item.answer && (
                        <div className="flex gap-3">
                          <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                            style={{ background: "linear-gradient(135deg,#2D7FF9,#B464F9)" }}>🤖</div>
                          <div className="rounded-xl rounded-tl-none px-4 py-3 max-w-lg text-sm leading-relaxed whitespace-pre-line"
                            style={{ background: "#162B50", color: "#C8D8F0" }}>
                            {item.answer}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                        style={{ background: "linear-gradient(135deg,#2D7FF9,#B464F9)" }}>🤖</div>
                      <div className="rounded-xl rounded-tl-none px-4 py-3 text-sm" style={{ background: "#162B50", color: "#4A6080" }}>
                        AI正在检索知识库<span className="typing-cursor" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex gap-2">
                    <input
                      className="flex-1 rounded-lg px-4 py-2.5 text-sm outline-none"
                      style={{ background: "#112240", border: "1px solid rgba(45,127,249,0.2)", color: "#fff" }}
                      placeholder="输入问题，支持中英文..."
                      value={inputQ}
                      onChange={e => setInputQ(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && handleAsk()}
                    />
                    <button
                      onClick={handleAsk}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                      style={{ background: "#2D7FF9", color: "#fff" }}
                    >发送</button>
                  </div>
                  <div className="flex gap-2 mt-2">
                    {["防水等级是多少？", "What is the MOQ?", "¿Cuáles son sus certificaciones?", "产品报价是多少？"].map(q => (
                      <button key={q} onClick={() => { setInputQ(q); }}
                        className="text-xs px-2.5 py-1 rounded-full transition-all hover:opacity-80"
                        style={{ background: "rgba(45,127,249,0.1)", color: "#2D7FF9", border: "1px solid rgba(45,127,249,0.2)" }}>
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl p-4" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
                  <h4 className="text-sm font-bold text-white mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>支持语言</h4>
                  {["🇨🇳 中文", "🇺🇸 English", "🇪🇸 Español", "🇩🇪 Deutsch", "🇫🇷 Français", "🇸🇦 العربية"].map(l => (
                    <div key={l} className="flex items-center gap-2 py-1.5 text-sm" style={{ color: "#8BA8CC" }}>
                      <span className="status-dot-green" />{l}
                    </div>
                  ))}
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(45,127,249,0.06)", border: "1px solid rgba(45,127,249,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#2D7FF9" }}>🎯 演示亮点</div>
                  <ul className="text-xs space-y-1.5" style={{ color: "#8BA8CC" }}>
                    <li>• AI自动检索最相关知识片段</li>
                    <li>• 答案附带来源文件引用</li>
                    <li>• 支持6种语言无缝切换</li>
                    <li>• 响应时间 &lt; 2秒</li>
                  </ul>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* ── Tab 3: AI Business Card ── */}
          <TabsContent value="card">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="rounded-xl p-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
                  <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>选择名片语言</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {cardLangs.map(l => (
                      <button key={l.code}
                        onClick={() => setSelectedLang(l.code)}
                        className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-all"
                        style={{
                          background: selectedLang === l.code ? "rgba(45,127,249,0.15)" : "#112240",
                          border: `1px solid ${selectedLang === l.code ? "#2D7FF9" : "rgba(255,255,255,0.05)"}`,
                          color: selectedLang === l.code ? "#2D7FF9" : "#8BA8CC"
                        }}>
                        <span>{l.flag}</span><span>{l.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl p-4" style={{ background: "rgba(45,200,150,0.06)", border: "1px solid rgba(45,200,150,0.2)" }}>
                  <div className="text-xs font-semibold mb-2" style={{ color: "#2DC896" }}>✨ AI自动生成</div>
                  <p className="text-xs leading-relaxed" style={{ color: "#8BA8CC" }}>
                    AI大脑自动从知识库提取公司信息、产品特点、联系方式，一键生成多语言专业名片，可直接分享给海外客户。
                  </p>
                </div>
              </div>

              {/* Business card preview */}
              <div>
                <div className="rounded-xl overflow-hidden" style={{
                  background: "linear-gradient(135deg, #0D1B2E 0%, #162B50 100%)",
                  border: "1px solid rgba(45,127,249,0.3)",
                  boxShadow: "0 20px 60px rgba(45,127,249,0.15)"
                }}>
                  <div className="h-1.5" style={{ background: "linear-gradient(90deg, #2D7FF9, #B464F9, #2DC896)" }} />
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-lg font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                          {selectedLang === "zh" ? aiBusinessCard.company : aiBusinessCard.companyEn}
                        </div>
                        <div className="text-xs mt-1" style={{ color: "#4A6080" }}>
                          {selectedLang === "zh" ? "深圳 · 中国" : "Shenzhen · China"}
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg,#2D7FF9,#B464F9)" }}>
                        <span className="text-white font-bold text-sm">AI</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="text-base font-semibold text-white">{aiBusinessCard.contact}</div>
                      <div className="text-sm" style={{ color: "#2D7FF9" }}>{cardTranslations[selectedLang].title}</div>
                    </div>
                    <div className="space-y-2 mb-4">
                      {[
                        { icon: "📱", value: aiBusinessCard.phone },
                        { icon: "✉️", value: aiBusinessCard.email },
                        { icon: "🌐", value: aiBusinessCard.website },
                        { icon: "💬", value: `WhatsApp: ${aiBusinessCard.whatsapp}` },
                      ].map(c => (
                        <div key={c.icon} className="flex items-center gap-2 text-sm" style={{ color: "#8BA8CC" }}>
                          <span>{c.icon}</span><span>{c.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3" style={{ borderTop: "1px solid rgba(45,127,249,0.15)" }}>
                      <div className="text-xs mb-2" style={{ color: "#4A6080" }}>
                        {selectedLang === "zh" ? "主营产品" : "Products"}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cardTranslations[selectedLang].products.split(" · ").map(p => (
                          <span key={p} className="text-xs px-2 py-0.5 rounded-full"
                            style={{ background: "rgba(45,127,249,0.12)", color: "#5BB8FF", border: "1px solid rgba(45,127,249,0.2)" }}>
                            {p}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {aiBusinessCard.certifications.map(c => (
                          <span key={c} className="text-xs px-2 py-0.5 rounded-full"
                            style={{ background: "rgba(45,200,150,0.1)", color: "#2DC896", border: "1px solid rgba(45,200,150,0.2)" }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => toast.success("名片已复制到剪贴板！")}
                  className="w-full mt-3 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "#2D7FF9", color: "#fff" }}>
                  📋 复制名片 / Share Card
                </button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
