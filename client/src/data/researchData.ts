// AI外贸智能体五大模块市场调研数据
// Design: 数据新闻学 + 深色科技感 — 深海蓝底色，电光蓝强调色，金黄次强调色

export interface Competitor {
  name: string;
  feature: string;
  pricing: string;
}

export interface KeyStat {
  label: string;
  value: string;
}

export interface ModuleData {
  id: string;
  module_name: string;
  short_name: string;
  icon: string;
  color: string;
  tagClass: string;
  market_size_2024: string;
  market_size_2024_num: number; // in billions USD
  market_size_2030: string;
  market_size_2030_num: number; // in billions USD
  cagr: string;
  cagr_num: number;
  key_players: Competitor[];
  pain_points: string[];
  opportunities: string[];
  challenges: string[];
  tech_highlights: string[];
  trend_summary: string;
  key_stats: KeyStat[];
  description: string;
}

export const modulesData: ModuleData[] = [
  {
    id: "brain",
    module_name: "企业AI大脑",
    short_name: "AI大脑",
    icon: "🧠",
    color: "#00D4FF",
    tagClass: "tag-brain",
    market_size_2024: "$2.49B",
    market_size_2024_num: 2.49,
    market_size_2030: "$18.9B",
    market_size_2030_num: 18.9,
    cagr: "40.2%",
    cagr_num: 40.2,
    key_players: [
      { name: "Notion AI", feature: "知识管理+AI写作，笔记与知识库一体化", pricing: "$8/月" },
      { name: "Confluence AI", feature: "企业级知识协作，与Jira深度集成", pricing: "$5.75/用户/月" },
      { name: "Guru", feature: "AI知识验证，实时知识推送", pricing: "$10/用户/月" },
      { name: "Glean", feature: "企业搜索+知识图谱，跨系统统一检索", pricing: "按需定价" },
      { name: "Tettra", feature: "轻量级团队知识库，Slack集成", pricing: "$8.33/用户/月" },
      { name: "Bloomfire", feature: "知识共享平台，AI内容推荐", pricing: "$25/用户/月" },
      { name: "Document360", feature: "产品知识库，多语言支持", pricing: "$149/月起" },
    ],
    pain_points: [
      "企业知识分散在多个系统，难以统一检索",
      "外贸产品信息更新频繁，AI训练数据滞后",
      "多语言知识库建设成本高",
      "知识结构化程度低，AI无法有效利用",
      "员工离职导致知识流失，传承困难",
    ],
    opportunities: [
      "RAG（检索增强生成）技术成熟，知识库AI化门槛大幅降低",
      "外贸企业数字化转型加速，知识管理需求激增",
      "多模态AI支持图片/视频产品资料自动结构化",
      "垂直行业大模型微调，外贸场景专属AI能力",
      "知识图谱与供应链数据融合，形成竞争壁垒",
    ],
    challenges: [
      "数据隐私与安全合规（GDPR等）",
      "知识库质量维护需持续人工投入",
      "AI幻觉问题影响知识准确性",
      "与现有ERP/CRM系统集成复杂",
    ],
    tech_highlights: [
      "RAG（检索增强生成）",
      "向量数据库（Pinecone/Weaviate）",
      "大语言模型微调（Fine-tuning）",
      "多模态理解（图文视频）",
      "知识图谱构建",
      "自动化结构整理（NLP）",
    ],
    trend_summary: "企业AI大脑市场将以40.2%的CAGR高速增长，RAG技术的成熟使外贸企业能以极低成本构建专属AI知识库。未来趋势是从'人找知识'转变为'知识找人'，AI主动推送相关产品信息、合规要求和市场洞察，成为外贸团队的智能神经中枢。多模态能力将使产品图片、视频、文档自动结构化，大幅降低知识管理成本。",
    key_stats: [
      { label: "全球知识管理市场规模（2024）", value: "$2.49B" },
      { label: "预测市场规模（2030）", value: "$18.9B" },
      { label: "年复合增长率", value: "40.2%" },
      { label: "企业知识利用率平均水平", value: "仅20%" },
      { label: "AI知识库降低客服成本", value: "30-40%" },
      { label: "员工查找信息平均耗时/天", value: "2.5小时" },
      { label: "采用AI知识库后效率提升", value: "35%" },
    ],
    description: "企业AI大脑是整个AI外贸智能体的核心基础设施，负责收集、整理和结构化企业的产品信息、行业知识、客户资料等，为其他四大模块提供智能支撑。",
  },
  {
    id: "site",
    module_name: "AI独立站",
    short_name: "AI独立站",
    icon: "🌐",
    color: "#00E5A0",
    tagClass: "tag-site",
    market_size_2024: "$3.1B",
    market_size_2024_num: 3.1,
    market_size_2030: "$15.52B",
    market_size_2030_num: 15.52,
    cagr: "20.9%",
    cagr_num: 20.9,
    key_players: [
      { name: "Shopify + AI", feature: "电商独立站龙头，AI产品描述生成", pricing: "$29-299/月" },
      { name: "Wix ADI", feature: "AI自动设计网站，拖拽编辑器", pricing: "$16-45/月" },
      { name: "Webflow AI", feature: "设计师级别网站，AI内容生成", pricing: "$14-212/月" },
      { name: "Framer AI", feature: "AI生成完整网站，设计感强", pricing: "$0-30/月" },
      { name: "10Web", feature: "WordPress+AI，SEO优化内置", pricing: "$10-60/月" },
      { name: "Durable AI", feature: "30秒生成网站，AI内容填充", pricing: "$12-20/月" },
      { name: "Hostinger AI", feature: "AI网站生成器，多语言支持", pricing: "$2.99-7.99/月" },
    ],
    pain_points: [
      "多语言外贸独立站建设成本高（翻译+本地化）",
      "SEO优化需要专业知识，中小企业难以维护",
      "产品更新频繁，手动维护网站内容耗时",
      "GEO（生成式引擎优化）是全新挑战，缺乏工具",
      "独立站流量获取难，依赖付费广告",
      "多平台内容同步发布效率低",
    ],
    opportunities: [
      "GEO优化成为新蓝海，AI搜索引擎流量红利期",
      "AI生成多语言内容，快速进入新兴市场",
      "智能A/B测试，自动优化转化率",
      "AI客服与独立站深度集成，提升询盘转化",
      "视觉AI生成产品图片，降低摄影成本",
    ],
    challenges: [
      "Google算法更新对AI生成内容的限制",
      "多语言SEO的技术复杂性",
      "独立站信任度建设周期长",
      "数据安全与用户隐私合规",
    ],
    tech_highlights: [
      "AI网站生成（LLM+模板引擎）",
      "SEO自动优化（关键词分析+内容生成）",
      "GEO优化（结构化数据+AI搜索适配）",
      "多语言自动翻译与本地化",
      "AI内容自动发布（博客/新闻）",
      "智能转化率优化（CRO）",
    ],
    trend_summary: "AI独立站市场以20.9%的CAGR稳健增长，GEO（生成式引擎优化）成为2025年最大增长驱动力。随着ChatGPT、Perplexity等AI搜索引擎崛起，传统SEO正在向GEO演进，能够被AI搜索引擎引用的独立站将获得巨大流量红利。AI自动生成多语言内容和自动发布能力，使中小外贸企业以极低成本运营专业级独立站成为可能。",
    key_stats: [
      { label: "AI网站建设工具市场规模（2024）", value: "$3.1B" },
      { label: "预测市场规模（2030）", value: "$15.52B" },
      { label: "年复合增长率", value: "20.9%" },
      { label: "全球外贸独立站数量", value: "2000万+" },
      { label: "AI生成内容节省时间", value: "70%" },
      { label: "多语言网站转化率提升", value: "40%" },
      { label: "GEO优化流量增长潜力", value: "3-5倍" },
    ],
    description: "AI独立站模块根据企业AI大脑自动生成多语种营销型独立站，内置SEO/GEO自动优化、AI写作和自动发布功能，帮助外贸企业快速建立全球数字营销阵地。",
  },
  {
    id: "social",
    module_name: "AI社媒",
    short_name: "AI社媒",
    icon: "📱",
    color: "#B57BFF",
    tagClass: "tag-social",
    market_size_2024: "$2.20B",
    market_size_2024_num: 2.2,
    market_size_2030: "$10.33B",
    market_size_2030_num: 10.33,
    cagr: "36.2%",
    cagr_num: 36.2,
    key_players: [
      { name: "Hootsuite + AI", feature: "社媒管理老牌，AI内容建议，多平台发布", pricing: "$99-249/月" },
      { name: "Buffer AI", feature: "简洁易用，AI文案生成，最佳发布时间", pricing: "$6-120/月" },
      { name: "Sprout Social", feature: "企业级社媒管理，AI情感分析", pricing: "$249-499/月" },
      { name: "Later AI", feature: "视觉内容规划，Instagram专注，AI字幕", pricing: "$18-80/月" },
      { name: "Jasper AI", feature: "AI营销文案专家，多语言，品牌语调", pricing: "$39-125/月" },
      { name: "Canva AI", feature: "AI设计+内容生成，视频制作", pricing: "$0-30/月" },
      { name: "Opus Clip", feature: "AI长视频剪短视频，TikTok/Reels优化", pricing: "$15-99/月" },
    ],
    pain_points: [
      "多平台内容创作耗时，团队人力不足",
      "外贸目标市场语言多样，多语言内容制作成本高",
      "视频内容制作门槛高，需要专业设备和技能",
      "社媒算法变化快，内容策略难以持续优化",
      "账号矩阵管理复杂，防封号技术要求高",
      "内容本地化不足，文化差异导致效果差",
    ],
    opportunities: [
      "短视频营销爆发，TikTok/Reels外贸流量红利",
      "AI多语言内容生成，快速覆盖多个目标市场",
      "指纹浏览器技术成熟，账号矩阵安全运营",
      "AI形象创作，打造专属外贸品牌IP",
      "社媒私信自动化，实现7×24小时客户互动",
    ],
    challenges: [
      "各平台内容政策和算法差异大",
      "AI生成内容的真实性和合规性",
      "账号封禁风险，平台反自动化措施",
      "视频AI生成质量仍有提升空间",
    ],
    tech_highlights: [
      "AI图文生成（Midjourney/DALL-E/Stable Diffusion）",
      "AI视频生成（Sora/Veo/Kling）",
      "多语言AI文案（GPT-4/Claude/DeepSeek）",
      "指纹浏览器（防关联检测）",
      "社媒自动发布API",
      "AI形象/数字人技术",
    ],
    trend_summary: "AI社媒营销市场以36.2%的高CAGR增长，视频内容AI化是最大趋势。Sora、Veo等视频生成模型的商业化将彻底改变外贸内容营销格局，企业可以AI自动生成多语言产品视频并分发到全球平台。指纹浏览器+AI自动发布的组合使账号矩阵运营成为可能，一人管理数十个账号不再是梦想。",
    key_stats: [
      { label: "AI社媒营销工具市场规模（2024）", value: "$2.20B" },
      { label: "预测市场规模（2030）", value: "$10.33B" },
      { label: "年复合增长率", value: "36.2%" },
      { label: "营销人员使用AI内容工具比例", value: "73%" },
      { label: "AI内容创作效率提升", value: "5-10倍" },
      { label: "TikTok外贸B2B询盘增长（2024）", value: "180%" },
      { label: "视频内容互动率vs图文", value: "高6倍" },
    ],
    description: "AI社媒模块通过指纹浏览器环境实现多账号安全运营，AI自动创作多语言图文/短视频内容，并自动发布到Facebook、YouTube、Instagram、TikTok、X等全球主流社交平台。",
  },
  {
    id: "leads",
    module_name: "AI自动获客",
    short_name: "AI获客",
    icon: "🎯",
    color: "#FFB800",
    tagClass: "tag-leads",
    market_size_2024: "$6.13B",
    market_size_2024_num: 6.13,
    market_size_2030: "$22.5B",
    market_size_2030_num: 22.5,
    cagr: "24.2%",
    cagr_num: 24.2,
    key_players: [
      { name: "Apollo.io", feature: "B2B线索数据库，AI邮件序列，2.75亿联系人", pricing: "$49-99/月" },
      { name: "ZoomInfo", feature: "企业级B2B数据，意图数据，AI评分", pricing: "$15,000+/年" },
      { name: "Instantly.ai", feature: "冷邮件自动化，AI个性化，无限账号", pricing: "$37-97/月" },
      { name: "Lemlist", feature: "多渠道外联，AI个性化图片，LinkedIn自动化", pricing: "$39-159/月" },
      { name: "Hunter.io", feature: "邮箱查找，邮件验证，域名搜索", pricing: "$34-149/月" },
      { name: "Lusha", feature: "B2B联系人数据，Chrome插件，CRM集成", pricing: "$29-51/月" },
      { name: "Waalaxy", feature: "LinkedIn+邮件自动化，AI消息生成", pricing: "$30-80/月" },
    ],
    pain_points: [
      "全球潜在客户数量庞大，人工筛选效率极低",
      "冷邮件打开率低，个性化程度不足",
      "WhatsApp/LinkedIn等平台手动操作耗时",
      "客户画像不精准，触达质量差",
      "海关数据利用率低，缺乏系统化分析工具",
      "多渠道获客数据孤立，无法统一管理",
    ],
    opportunities: [
      "AI精准客户画像，从海量数据中找到高意向买家",
      "多渠道自动化触达（邮件+LinkedIn+WhatsApp）",
      "海关数据+AI分析，发现竞争对手客户",
      "AI个性化邮件生成，大幅提升回复率",
      "意图数据（Intent Data）识别主动采购信号",
    ],
    challenges: [
      "反垃圾邮件法规（CAN-SPAM/GDPR）合规风险",
      "平台反自动化措施日益严格",
      "数据质量参差不齐，联系人信息过时",
      "AI个性化与批量发送的平衡",
    ],
    tech_highlights: [
      "浏览器自动化（Puppeteer/Playwright）",
      "AI邮件个性化生成",
      "海关数据挖掘与分析",
      "社媒客户深度挖掘",
      "WhatsApp Business API自动化",
      "意图数据识别（Intent Data）",
      "预测分析和个性化推荐",
    ],
    trend_summary: "AI自动获客市场规模达$6.13B，是五大模块中规模最大的细分市场。AI技术使外贸企业能够从全球数亿家企业中精准识别目标客户，并通过多渠道自动化触达实现规模化获客。海关数据+AI分析成为新的竞争利器，帮助企业直接挖掘竞争对手的客户资源。WhatsApp自动化是2025年最热门的增长方向。",
    key_stats: [
      { label: "AI销售自动化市场规模（2024）", value: "$6.13B" },
      { label: "预测市场规模（2030）", value: "$22.5B" },
      { label: "年复合增长率", value: "24.2%" },
      { label: "AI邮件个性化提升回复率", value: "3-5倍" },
      { label: "全球B2B企业数量", value: "3.3亿+" },
      { label: "外贸企业平均获客成本降低", value: "60%" },
      { label: "WhatsApp全球活跃用户", value: "30亿" },
    ],
    description: "AI自动获客模块根据企业客户画像，在全球范围内自动挖掘潜在买家，通过AI邮件、WhatsApp、LinkedIn等多渠道自动触达，实现7×24小时不间断获客。",
  },
  {
    id: "crm",
    module_name: "AI CRM",
    short_name: "AI CRM",
    icon: "💼",
    color: "#FF6B35",
    tagClass: "tag-crm",
    market_size_2024: "$5.248B",
    market_size_2024_num: 5.248,
    market_size_2030: "$23.078B",
    market_size_2030_num: 23.078,
    cagr: "28%",
    cagr_num: 28,
    key_players: [
      { name: "Salesforce Einstein", feature: "全球CRM标杆，AI预测分析，高度可定制", pricing: "$25-300/用户/月" },
      { name: "HubSpot CRM", feature: "营销驱动型，AI线索评分，免费入门版", pricing: "$0-1200/月" },
      { name: "Pipedrive AI", feature: "销售管道专注，直观视图，AI助手", pricing: "$14-99/用户/月" },
      { name: "富通天下", feature: "外贸专属，AiReach精准挖掘，本土化适配", pricing: "按需定价" },
      { name: "纷享销客", feature: "国产老牌，营销销售服务一体化闭环", pricing: "按需定价" },
      { name: "超兔一体云", feature: "中小企业优选，多渠道获客+AI工作流", pricing: "按需定价" },
      { name: "悟空AI CRM", feature: "本土AI技术，中文语境适配，边缘计算", pricing: "按需定价" },
    ],
    pain_points: [
      "客户信息分散，传统Excel管理易丢失",
      "询盘渠道碎片化，高价值线索遗漏",
      "销售流程无标准，新人上手周期长",
      "跟进效率低下，手工记录易遗忘",
      "信息孤岛，多部门协作障碍",
      "跨境业务时差、文化多样性挑战",
      "多币种核算、海外客户行为分析难",
    ],
    opportunities: [
      "AI驱动超个性化客户体验",
      "预测分析识别高价值商机",
      "自动化重复任务，销售专注高价值工作",
      "IoT+大数据集成，深度客户行为洞察",
      "AI合同管理与风险预警",
    ],
    challenges: [
      "数据质量问题和数据偏差",
      "AI决策黑箱效应，缺乏透明度",
      "数据隐私和伦理考量",
      "与现有系统集成复杂度高",
    ],
    tech_highlights: [
      "机器学习（ML）预测分析",
      "自然语言处理（NLP）",
      "AI客户行为分析",
      "智能翻译与时区识别",
      "商机预测与评分",
      "自动化营销工作流",
      "云计算与边缘计算",
    ],
    trend_summary: "AI CRM市场以28%的CAGR强劲增长，预计2030年达$23B。96%的企业计划增强AI在CRM中的能力，AI将使线索生成提升44%，客户互动效果提升65%。外贸专属CRM正在成为新赛道，融合获客、沟通、商机管理的一体化平台将是未来主流形态，精准商机库+AI客户确认的商业模式具有极强的市场竞争力。",
    key_stats: [
      { label: "AI CRM市场规模（2024）", value: "$5.248B" },
      { label: "预测市场规模（2030）", value: "$23.078B" },
      { label: "年复合增长率", value: "28%" },
      { label: "企业计划增强AI CRM能力比例", value: "96%" },
      { label: "AI提升线索生成效率", value: "44%" },
      { label: "AI提升客户互动效果", value: "65%" },
      { label: "营销领导者认为AI直接影响收入比例", value: "80%" },
    ],
    description: "AI CRM模块提供精准商机库、客户确认与扣费、交付详细精准商机等核心功能，是AI外贸智能体变现的核心环节，将获客成果转化为可交付的商业价值。",
  },
];

// Market size comparison data for charts
export const marketSizeData = modulesData.map(m => ({
  name: m.short_name,
  "2024年": m.market_size_2024_num,
  "2030年(预测)": m.market_size_2030_num,
  color: m.color,
}));

// CAGR comparison data
export const cagrData = modulesData.map(m => ({
  name: m.short_name,
  cagr: m.cagr_num,
  color: m.color,
}));

// Total market overview
export const totalMarket = {
  total2024: modulesData.reduce((sum, m) => sum + m.market_size_2024_num, 0).toFixed(2),
  total2030: modulesData.reduce((sum, m) => sum + m.market_size_2030_num, 0).toFixed(2),
  avgCagr: (modulesData.reduce((sum, m) => sum + m.cagr_num, 0) / modulesData.length).toFixed(1),
};

// Growth projection data (2024-2030)
export const growthProjection = [
  { year: "2024", brain: 2.49, site: 3.1, social: 2.2, leads: 6.13, crm: 5.248 },
  { year: "2025", brain: 3.49, site: 3.75, social: 3.0, leads: 7.62, crm: 6.72 },
  { year: "2026", brain: 4.89, site: 4.53, social: 4.09, leads: 9.47, crm: 8.6 },
  { year: "2027", brain: 6.86, site: 5.48, social: 5.57, leads: 11.77, crm: 11.0 },
  { year: "2028", brain: 9.62, site: 6.63, social: 7.58, leads: 14.63, crm: 14.08 },
  { year: "2029", brain: 13.49, site: 8.02, social: 10.33, leads: 18.18, crm: 18.02 },
  { year: "2030", brain: 18.9, site: 15.52, social: 10.33, leads: 22.5, crm: 23.078 },
];
