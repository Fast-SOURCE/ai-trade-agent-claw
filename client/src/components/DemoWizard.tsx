import { useState } from "react";
import { useLocation } from "wouter";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface DemoWizardProps {
  open: boolean;
  onClose: () => void;
}

const steps = [
  {
    id: 1,
    module: "🧠 企业AI大脑",
    color: "#2D7FF9",
    path: "/brain",
    title: "第一步：上传企业知识库",
    duration: "约3分钟",
    objective: "让客户看到：上传产品资料后，AI立即能用多语言回答专业问题",
    actions: [
      "点击「上传文件」，演示上传产品目录PDF",
      "等待进度条完成，展示AI自动提取知识片段",
      "切换到「AI多语言问答」标签",
      "输入英文问题：'What is the MOQ for LED strip lights?'",
      "展示AI基于知识库的精准回答和来源引用",
      "切换到「AI名片生成」，展示多语言名片一键切换",
    ],
    talkingPoints: [
      "「您看，我们只需上传PDF，AI就能立刻用英文、西班牙文回答客户问题，不需要人工翻译」",
      "「每个答案都有来源引用，客户问什么都有据可查，大大提升专业度」",
      "「这就是企业AI大脑——把您多年的产品知识变成24小时在线的AI专家」",
    ],
    keyQuestion: "客户常问：「AI回答准确吗？」→ 答：「AI只基于您上传的资料回答，不会编造，准确率取决于资料质量」",
  },
  {
    id: 2,
    module: "🌐 AI独立站",
    color: "#2DC896",
    path: "/site",
    title: "第二步：30秒生成多语言独立站",
    duration: "约3分钟",
    objective: "让客户看到：基于AI大脑知识库，30秒内自动生成专业多语言外贸独立站",
    actions: [
      "进入「建站向导」，展示已预填的企业信息",
      "选择「现代科技风」模板",
      "点击「AI一键生成」，等待进度动画完成",
      "展示生成的网站预览，切换不同语言版本",
      "切换到「SEO优化」标签，展示关键词排名数据",
      "展示GEO收录状态（Google AI Overview等）",
    ],
    talkingPoints: [
      "「传统建站需要2-3周，我们30秒完成，而且自动生成6种语言版本」",
      "「SEO关键词'LED strip lights manufacturer'已经排到第8位，带来每月3800次有机流量」",
      "「GEO是新趋势——当买家问ChatGPT、Perplexity找供应商时，您的网站会被推荐」",
    ],
    keyQuestion: "客户常问：「网站可以自定义吗？」→ 答：「可以，AI生成后您可以随时修改内容，也支持绑定自己的域名」",
  },
  {
    id: 3,
    module: "📱 AI社媒",
    color: "#B464F9",
    path: "/social",
    title: "第三步：AI自动运营5大社媒平台",
    duration: "约3分钟",
    objective: "让客户看到：AI自动生成多语言内容，一键发布到LinkedIn、Facebook等5大平台",
    actions: [
      "选择发布平台：LinkedIn + Facebook + Instagram",
      "选择内容类型「图文帖子」，语言选「English」",
      "点击「AI生成内容」，等待AI创作",
      "展示生成的专业英文帖子（含hashtag、CTA）",
      "切换语言到「Español」，再次生成对比",
      "点击「一键发布」，展示发布成功动画",
      "切换到「数据总览」，展示各平台粉丝和互动数据",
    ],
    talkingPoints: [
      "「一个人管5个平台，每天自动发布，相当于雇了一个专职社媒运营」",
      "「AI会根据不同平台的风格调整内容，LinkedIn更专业，Instagram更视觉化」",
      "「我们的客户平均3个月内社媒获客占比提升到30%以上」",
    ],
    keyQuestion: "客户常问：「会不会被平台封号？」→ 答：「我们使用指纹浏览器技术，模拟真人操作，大幅降低封号风险」",
  },
  {
    id: 4,
    module: "🎯 AI自动获客",
    color: "#F5A623",
    path: "/leads",
    title: "第四步：AI全球自动挖掘潜在客户",
    duration: "约4分钟",
    objective: "让客户看到：AI根据客户画像，从LinkedIn/Google/海关数据自动挖掘高意向潜在客户，并发送个性化开发信",
    actions: [
      "展示已挖掘的客户列表（8个国家，评分92-72分）",
      "点击「AI挖掘新客户」，展示进度动画",
      "挖掘完成后，展示新增的2个高质量客户",
      "点击「Nordic Light AS」客户，切换到邮件标签",
      "展示AI自动个性化的开发信（已填入公司名、国家）",
      "点击「立即发送」，展示发送成功",
      "切换到「获客漏斗」，展示500→28的转化数据",
    ],
    talkingPoints: [
      "「传统外贸找客户靠展会、靠人脉，我们AI每天自动挖掘，全球覆盖」",
      "「每封邮件都是AI个性化的，提到客户公司名、国家市场，打开率比群发高3倍」",
      "「您看这个漏斗：发500封邮件，28个回复，8个转化——这就是AI获客的效率」",
    ],
    keyQuestion: "客户常问：「客户数据准确吗？」→ 答：「我们整合LinkedIn、Google、海关数据三方验证，准确率超过85%」",
  },
  {
    id: 5,
    module: "💼 AI CRM",
    color: "#F96464",
    path: "/crm",
    title: "第五步：精准商机管理与成交",
    duration: "约3分钟",
    objective: "让客户看到：AI CRM精准筛选高意向商机，AI洞察辅助销售决策，积分制解锁详细信息",
    actions: [
      "展示销售管道看板（5个阶段，48个商机）",
      "点击「Nordic Light AS」商机卡片",
      "展示AI洞察：「该客户近期发布仓库扩建公告，建议优先跟进」",
      "切换到「精准商机库」标签",
      "点击「Luminos GmbH」的「解锁」按钮，展示积分扣除动画",
      "解锁后展示完整联系方式和沟通记录",
      "切换到「客户画像」标签，展示雷达图分析",
    ],
    talkingPoints: [
      "「AI CRM不只是记录客户，它会主动告诉您哪个客户最值得跟进，为什么」",
      "「积分制解锁机制，确保销售只跟进真正高质量的商机，不浪费时间」",
      "「从AI大脑到CRM成交，这是一个完整的外贸AI闭环——1个AI员工就是1支营销铁军」",
    ],
    keyQuestion: "客户常问：「和普通CRM有什么区别？」→ 答：「普通CRM是被动记录，我们是主动AI推荐——AI告诉您该做什么，而不是等您来查」",
  },
];

export default function DemoWizard({ open, onClose }: DemoWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [, navigate] = useLocation();

  const step = steps[currentStep];

  const handleNavigate = () => {
    navigate(step.path);
    onClose();
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };
  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden"
        style={{ background: "#0A1628", border: "1px solid rgba(45,127,249,0.2)" }}>
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between"
          style={{ borderBottom: "1px solid rgba(45,127,249,0.1)", background: "#080F1E" }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #2D7FF9, #B464F9)" }}>
              <span className="text-white font-bold text-sm">▶</span>
            </div>
            <div>
              <div className="font-bold text-white text-sm" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                演示向导
              </div>
              <div className="text-xs" style={{ color: "#4A6080" }}>战略客户全链路演示 · 共5步</div>
            </div>
          </div>
          {/* Step indicators */}
          <div className="flex gap-1.5">
            {steps.map((s, i) => (
              <button key={s.id} onClick={() => setCurrentStep(i)}
                className="w-6 h-6 rounded-full text-xs font-bold transition-all flex items-center justify-center"
                style={{
                  background: i === currentStep ? step.color : i < currentStep ? "rgba(45,200,150,0.3)" : "#112240",
                  color: i === currentStep ? "#fff" : i < currentStep ? "#2DC896" : "#4A6080",
                  border: `1px solid ${i === currentStep ? step.color : "transparent"}`,
                }}>
                {i < currentStep ? "✓" : s.id}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: "70vh" }}>
          {/* Step header */}
          <div className="flex items-start gap-3 mb-5">
            <div className="text-2xl">{step.module.split(" ")[0]}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: `${step.color}20`, color: step.color }}>
                  Step {step.id}/5
                </span>
                <span className="text-xs" style={{ color: "#4A6080" }}>⏱ {step.duration}</span>
              </div>
              <h2 className="font-bold text-white text-base" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                {step.title}
              </h2>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: "#8BA8CC" }}>
                🎯 <strong style={{ color: "#C8D8F0" }}>演示目标：</strong>{step.objective}
              </p>
            </div>
          </div>

          {/* Actions checklist */}
          <div className="rounded-xl p-4 mb-4" style={{ background: "#0F2040", border: `1px solid ${step.color}20` }}>
            <div className="text-xs font-semibold mb-3" style={{ color: step.color }}>📋 演示步骤</div>
            <div className="space-y-2">
              {step.actions.map((action, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs" style={{ color: "#C8D8F0" }}>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5"
                    style={{ background: `${step.color}20`, color: step.color }}>
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{action}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Talking points */}
          <div className="rounded-xl p-4 mb-4" style={{ background: "rgba(45,200,150,0.04)", border: "1px solid rgba(45,200,150,0.15)" }}>
            <div className="text-xs font-semibold mb-3" style={{ color: "#2DC896" }}>💬 话术建议</div>
            <div className="space-y-2">
              {step.talkingPoints.map((point, i) => (
                <div key={i} className="text-xs leading-relaxed italic" style={{ color: "#8BA8CC" }}>
                  {point}
                </div>
              ))}
            </div>
          </div>

          {/* Key Q&A */}
          <div className="rounded-xl p-4" style={{ background: "rgba(245,166,35,0.04)", border: "1px solid rgba(245,166,35,0.15)" }}>
            <div className="text-xs font-semibold mb-2" style={{ color: "#F5A623" }}>❓ 预判客户问题</div>
            <p className="text-xs leading-relaxed" style={{ color: "#C8D8F0" }}>{step.keyQuestion}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 flex items-center justify-between"
          style={{ borderTop: "1px solid rgba(45,127,249,0.1)", background: "#080F1E" }}>
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-30"
            style={{ background: "#112240", color: "#8BA8CC", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            ← 上一步
          </button>

          <button
            onClick={handleNavigate}
            className="px-5 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
            style={{ background: step.color, color: "#fff" }}
          >
            进入 {step.module} 演示 →
          </button>

          {currentStep < steps.length - 1 ? (
            <button
              onClick={handleNext}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{ background: "#112240", color: "#8BA8CC", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              下一步 →
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{ background: "rgba(45,200,150,0.15)", color: "#2DC896", border: "1px solid rgba(45,200,150,0.2)" }}
            >
              ✓ 完成演示
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
