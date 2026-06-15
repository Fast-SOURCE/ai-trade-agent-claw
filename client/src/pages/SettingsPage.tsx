import { useState, useEffect } from "react";
import AppLayout from "@/components/AppLayout";
import { getLLMConfig, saveLLMConfig, LLMProvider, LLMConfig } from "@/lib/llmService";
import { toast } from "sonner";

const providers: { value: LLMProvider; label: string; icon: string; desc: string; models: string[]; endpoint: string }[] = [
  {
    value: "deepseek",
    label: "DeepSeek",
    icon: "🤖",
    desc: "国内可直连，性价比极高，推荐首选",
    models: ["deepseek-chat", "deepseek-reasoner"],
    endpoint: "https://api.deepseek.com/v1",
  },
  {
    value: "openai",
    label: "OpenAI / GPT",
    icon: "⚡",
    desc: "GPT-4o-mini性价比高，需科学上网",
    models: ["gpt-4o-mini", "gpt-4o", "gpt-3.5-turbo"],
    endpoint: "https://api.openai.com/v1",
  },
];

// Demo reset items with descriptions
const RESET_ITEMS = [
  { icon: "🧠", module: "企业AI大脑", desc: "清除上传文件记录、AI问答历史" },
  { icon: "🌐", module: "AI独立站", desc: "重置建站进度、语言版本状态" },
  { icon: "📱", module: "AI社媒", desc: "清除已生成内容、发布记录" },
  { icon: "🎯", module: "AI自动获客", desc: "清除已挖掘客户、邮件发送记录" },
  { icon: "💼", module: "AI CRM", desc: "重置商机解锁状态、销售管道" },
];

export default function SettingsPage() {
  const [config, setConfig] = useState<LLMConfig>({ provider: "deepseek", apiKey: "", model: "deepseek-chat" });
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetCountdown, setResetCountdown] = useState(0);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    const saved = getLLMConfig();
    if (saved.provider !== "mock") setConfig(saved);
    else setConfig({ provider: "deepseek", apiKey: "", model: "deepseek-chat" });
  }, []);

  const selectedProvider = providers.find((p) => p.value === config.provider)!;

  const handleProviderChange = (pv: LLMProvider) => {
    const p = providers.find((x) => x.value === pv)!;
    setConfig({ provider: pv, apiKey: config.apiKey, model: p.models[0] });
    setTestResult(null);
  };

  const handleSave = () => {
    if (!config.apiKey.trim()) {
      toast.error("请输入 API Key");
      return;
    }
    saveLLMConfig(config);
    toast.success("✅ API配置已保存！AI模块将使用真实大模型");
  };

  const handleTest = async () => {
    if (!config.apiKey.trim()) {
      toast.error("请先输入 API Key");
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      const endpoint =
        config.provider === "deepseek"
          ? "https://api.deepseek.com/v1/chat/completions"
          : "https://api.openai.com/v1/chat/completions";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify({
          model: config.model,
          messages: [{ role: "user", content: "Reply with exactly: OK" }],
          max_tokens: 10,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const reply = data.choices?.[0]?.message?.content || "";
        setTestResult({ ok: true, msg: `连接成功！模型回复：${reply}` });
        toast.success("✅ API连接测试通过！");
      } else {
        const err = await res.text();
        setTestResult({ ok: false, msg: `错误 ${res.status}: ${err.slice(0, 120)}` });
        toast.error("API连接失败，请检查Key是否正确");
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      setTestResult({ ok: false, msg: `网络错误: ${msg}` });
      toast.error("网络连接失败");
    } finally {
      setTesting(false);
    }
  };

  const handleClear = () => {
    saveLLMConfig({ provider: "mock", apiKey: "", model: "mock" });
    setConfig({ provider: "deepseek", apiKey: "", model: "deepseek-chat" });
    setTestResult(null);
    toast.info("已清除API配置，恢复演示模式");
  };

  const handleResetClick = () => {
    setShowResetConfirm(true);
    setResetCountdown(3);
    // Countdown timer
    let count = 3;
    const timer = setInterval(() => {
      count -= 1;
      setResetCountdown(count);
      if (count <= 0) clearInterval(timer);
    }, 1000);
  };

  const handleConfirmReset = () => {
    setResetting(true);
    // Clear only demo-related localStorage keys (preserve theme preference)
    const keysToKeep = ["theme"];
    const allKeys = Object.keys(localStorage);
    allKeys.forEach((key) => {
      if (!keysToKeep.includes(key)) localStorage.removeItem(key);
    });
    // Brief visual feedback before reload
    setTimeout(() => {
      toast.success("演示数据已重置，即将刷新...");
      setTimeout(() => window.location.href = "/", 800);
    }, 400);
  };

  return (
    <AppLayout
      title="系统设置"
      subtitle="大模型配置 · API Key管理"
      badge="Settings"
      badgeColor="#4A6080"
    >
      <div className="p-6 max-w-3xl">
        {/* Header notice */}
        <div className="rounded-xl p-4 mb-6 flex items-start gap-3"
          style={{ background: "rgba(45,127,249,0.06)", border: "1px solid rgba(45,127,249,0.2)" }}>
          <span className="text-xl flex-shrink-0">🔑</span>
          <div>
            <div className="text-sm font-semibold text-white mb-1">大模型 API 配置</div>
            <p className="text-xs leading-relaxed" style={{ color: "#8BA8CC" }}>
              配置后，AI问答、邮件生成、社媒内容创作将调用真实大模型，演示效果更真实有说服力。
              API Key 仅存储在本地浏览器，不会上传到任何服务器。
            </p>
          </div>
        </div>

        {/* Provider selection */}
        <div className="rounded-xl p-5 mb-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
          <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            选择模型提供商
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {providers.map((p) => (
              <button
                key={p.value}
                onClick={() => handleProviderChange(p.value)}
                className="rounded-xl p-4 text-left transition-all"
                style={{
                  background: config.provider === p.value ? "rgba(45,127,249,0.12)" : "#112240",
                  border: `1px solid ${config.provider === p.value ? "#2D7FF9" : "rgba(255,255,255,0.05)"}`,
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{p.icon}</span>
                  <span className="font-semibold text-white text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                    {p.label}
                  </span>
                  {config.provider === p.value && (
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(45,127,249,0.2)", color: "#2D7FF9" }}>
                      已选
                    </span>
                  )}
                </div>
                <p className="text-xs" style={{ color: "#4A6080" }}>{p.desc}</p>
                <p className="text-xs mt-1" style={{ color: "#2D5070" }}>端点：{p.endpoint}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Model selection */}
        <div className="rounded-xl p-5 mb-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
          <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            选择模型
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedProvider.models.map((m) => (
              <button
                key={m}
                onClick={() => setConfig((c) => ({ ...c, model: m }))}
                className="text-sm px-4 py-2 rounded-lg transition-all font-mono"
                style={{
                  background: config.model === m ? "rgba(45,127,249,0.15)" : "#112240",
                  border: `1px solid ${config.model === m ? "#2D7FF9" : "rgba(255,255,255,0.05)"}`,
                  color: config.model === m ? "#2D7FF9" : "#8BA8CC",
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* API Key input */}
        <div className="rounded-xl p-5 mb-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
          <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            API Key
          </h3>
          <div className="flex gap-2 mb-3">
            <input
              type={showKey ? "text" : "password"}
              className="flex-1 rounded-lg px-4 py-3 text-sm font-mono outline-none"
              style={{ background: "#112240", border: "1px solid rgba(45,127,249,0.2)", color: "#fff" }}
              placeholder={`输入 ${selectedProvider.label} API Key...`}
              value={config.apiKey}
              onChange={(e) => setConfig((c) => ({ ...c, apiKey: e.target.value }))}
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="px-3 rounded-lg text-sm transition-all"
              style={{ background: "#112240", border: "1px solid rgba(45,127,249,0.2)", color: "#4A6080" }}
            >
              {showKey ? "🙈" : "👁️"}
            </button>
          </div>
          {config.provider === "deepseek" && (
            <p className="text-xs" style={{ color: "#4A6080" }}>
              获取地址：
              <a href="https://platform.deepseek.com/api_keys" target="_blank" rel="noreferrer"
                className="underline" style={{ color: "#2D7FF9" }}>
                platform.deepseek.com/api_keys
              </a>
            </p>
          )}
          {config.provider === "openai" && (
            <p className="text-xs" style={{ color: "#4A6080" }}>
              获取地址：
              <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer"
                className="underline" style={{ color: "#2D7FF9" }}>
                platform.openai.com/api-keys
              </a>
            </p>
          )}

          {/* Test result */}
          {testResult && (
            <div className="mt-3 rounded-lg p-3 text-xs"
              style={{
                background: testResult.ok ? "rgba(45,200,150,0.08)" : "rgba(249,100,100,0.08)",
                border: `1px solid ${testResult.ok ? "rgba(45,200,150,0.2)" : "rgba(249,100,100,0.2)"}`,
                color: testResult.ok ? "#2DC896" : "#F96464",
              }}>
              {testResult.ok ? "✅ " : "❌ "}{testResult.msg}
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleTest}
            disabled={testing}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-all disabled:opacity-60"
            style={{ background: "#112240", color: "#2D7FF9", border: "1px solid rgba(45,127,249,0.3)" }}
          >
            {testing ? "⟳ 测试中..." : "🔌 测试连接"}
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: "#2D7FF9", color: "#fff" }}
          >
            💾 保存配置
          </button>
          <button
            onClick={handleClear}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-all"
            style={{ background: "#112240", color: "#F96464", border: "1px solid rgba(249,100,100,0.2)" }}
          >
            🗑️ 清除
          </button>
        </div>

        {/* Module status */}
        <div className="rounded-xl p-5 mt-5" style={{ background: "#0F2040", border: "1px solid rgba(45,127,249,0.12)" }}>
          <h3 className="font-bold text-white mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            AI模块状态
          </h3>
          <div className="space-y-3">
            {[
              { module: "🧠 企业AI大脑 · AI问答", desc: "知识库问答将调用真实LLM生成答案" },
              { module: "📱 AI社媒 · 内容创作", desc: "图文帖子、短视频脚本将由真实AI生成" },
              { module: "🎯 AI自动获客 · 邮件生成", desc: "开发信将根据客户信息由AI个性化生成" },
            ].map((item) => {
              const configured = config.apiKey.trim().length > 0;
              return (
                <div key={item.module} className="flex items-center gap-3 py-2.5"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <span className="text-sm font-medium text-white flex-1">{item.module}</span>
                  <div className="text-right">
                    <div className="text-xs" style={{ color: "#4A6080" }}>{item.desc}</div>
                    <div className="text-xs mt-0.5 font-semibold"
                      style={{ color: configured ? "#2DC896" : "#F5A623" }}>
                      {configured ? "✓ 真实AI模式" : "⚠ 演示模式"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Demo Data Reset Section ── */}
        <div className="rounded-xl p-5 mt-5" style={{ background: "#0F2040", border: "1px solid rgba(249,100,100,0.15)" }}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-bold text-white mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                🔄 演示数据管理
              </h3>
              <p className="text-xs" style={{ color: "#8BA8CC" }}>
                在每次客户演示前，一键重置所有模块状态，确保从干净初始状态开始演示
              </p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full flex-shrink-0"
              style={{ background: "rgba(245,166,35,0.1)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.2)" }}>
              演示工具
            </span>
          </div>

          {/* What will be reset */}
          <div className="rounded-lg p-3 mb-4" style={{ background: "rgba(0,0,0,0.2)" }}>
            <div className="text-xs font-semibold mb-2" style={{ color: "#4A6080" }}>重置内容包括：</div>
            <div className="grid grid-cols-1 gap-1.5">
              {RESET_ITEMS.map((item) => (
                <div key={item.module} className="flex items-center gap-2.5">
                  <span className="text-sm flex-shrink-0">{item.icon}</span>
                  <span className="text-xs font-medium" style={{ color: "#8BA8CC", minWidth: "90px" }}>{item.module}</span>
                  <span className="text-xs" style={{ color: "#4A6080" }}>— {item.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleResetClick}
            disabled={resetting}
            className="w-full py-3 rounded-lg text-sm font-bold transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            style={{
              background: "rgba(249,100,100,0.1)",
              border: "1px solid rgba(249,100,100,0.3)",
              color: "#F96464",
            }}
          >
            {resetting ? (
              <>⏳ 重置中...即将跳转到控制台</>
            ) : (
              <>🔄 一键重置全部演示数据</>
            )}
          </button>
        </div>

        {/* ── Reset Confirmation Modal ── */}
        {showResetConfirm && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={(e) => { if (e.target === e.currentTarget && !resetting) setShowResetConfirm(false); }}
          >
            <div
              className="rounded-2xl p-6 w-full max-w-md mx-4"
              style={{
                background: "#0F2040",
                border: "1px solid rgba(249,100,100,0.3)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
              }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                  style={{ background: "rgba(249,100,100,0.1)", border: "2px solid rgba(249,100,100,0.3)" }}>
                  ⚠️
                </div>
              </div>

              <h3 className="text-center text-lg font-bold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                确认重置演示数据？
              </h3>
              <p className="text-center text-sm mb-5" style={{ color: "#8BA8CC" }}>
                此操作将清除本次演示中所有模块的交互记录，<br />
                并自动跳转到控制台首页。此操作不可撤销。
              </p>

              {/* What will be cleared */}
              <div className="rounded-lg p-3 mb-5" style={{ background: "rgba(249,100,100,0.05)", border: "1px solid rgba(249,100,100,0.15)" }}>
                <div className="text-xs font-semibold mb-2" style={{ color: "#F96464" }}>将被重置的内容：</div>
                <div className="space-y-1">
                  {RESET_ITEMS.map((item) => (
                    <div key={item.module} className="flex items-center gap-2 text-xs" style={{ color: "#8BA8CC" }}>
                      <span>{item.icon}</span>
                      <span className="font-medium">{item.module}</span>
                      <span style={{ color: "#4A6080" }}>— {item.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  disabled={resetting}
                  className="flex-1 py-3 rounded-lg text-sm font-semibold transition-all"
                  style={{ background: "#112240", color: "#8BA8CC", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  取消
                </button>
                <button
                  onClick={handleConfirmReset}
                  disabled={resetting || resetCountdown > 0}
                  className="flex-1 py-3 rounded-lg text-sm font-bold transition-all disabled:opacity-60"
                  style={{
                    background: resetCountdown > 0 ? "rgba(249,100,100,0.1)" : "#F96464",
                    color: resetCountdown > 0 ? "#F96464" : "#fff",
                    border: "1px solid rgba(249,100,100,0.4)",
                  }}
                >
                  {resetting
                    ? "⏳ 重置中..."
                    : resetCountdown > 0
                    ? `请等待 ${resetCountdown}s...`
                    : "确认重置"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
