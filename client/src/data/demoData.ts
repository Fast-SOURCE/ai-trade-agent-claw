// ============================================================
// 外贸AI Claw MVP 演示数据
// 所有演示数据均为模拟数据，仅用于战略客户演示
// ============================================================

// ── Module 1: 企业AI大脑 ──────────────────────────────────
export const knowledgeFiles = [
  { id: 1, name: "产品目录_2026.pdf", size: "2.4 MB", type: "pdf", status: "indexed", chunks: 128, uploadTime: "2026-05-20" },
  { id: 2, name: "公司介绍_中英双语.docx", size: "1.1 MB", type: "doc", status: "indexed", chunks: 56, uploadTime: "2026-05-20" },
  { id: 3, name: "产品规格书_LED灯具.xlsx", size: "0.8 MB", type: "xlsx", status: "indexed", chunks: 34, uploadTime: "2026-05-21" },
  { id: 4, name: "出口资质证书.jpg", size: "0.3 MB", type: "img", status: "indexed", chunks: 8, uploadTime: "2026-05-21" },
  { id: 5, name: "客户案例_欧美市场.pdf", size: "3.2 MB", type: "pdf", status: "indexing", chunks: 0, uploadTime: "2026-05-24" },
];

export const aiQAHistory = [
  {
    id: 1,
    question: "我们的LED灯具最高防水等级是多少？",
    answer: "根据产品规格书，贵司LED灯具系列最高防水等级为 **IP68**，适用于水下1.5米深度持续浸泡环境。具体型号：LED-Pro系列（IP68）、LED-Standard系列（IP65）。该信息来源于《产品规格书_LED灯具.xlsx》第3页。",
    lang: "zh",
    sources: ["产品规格书_LED灯具.xlsx"],
    time: "14:32"
  },
  {
    id: 2,
    question: "What is the minimum order quantity for your LED strip lights?",
    answer: "According to our product catalog, the minimum order quantity (MOQ) for LED strip lights is **500 meters** per order. For custom specifications or OEM orders, the MOQ is 1,000 meters. We offer competitive pricing for orders above 5,000 meters. Source: Product Catalog 2026, Page 12.",
    lang: "en",
    sources: ["产品目录_2026.pdf"],
    time: "14:35"
  },
  {
    id: 3,
    question: "¿Cuáles son sus certificaciones de exportación?",
    answer: "Según nuestros documentos de certificación, contamos con las siguientes certificaciones: **CE** (Unión Europea), **RoHS** (Restricción de sustancias peligrosas), **UL** (Norteamérica), **SAA** (Australia). Todas las certificaciones están vigentes hasta 2027. Fuente: Certificados de Calificación de Exportación.",
    lang: "es",
    sources: ["出口资质证书.jpg"],
    time: "14:38"
  }
];

export const aiBusinessCard = {
  company: "深圳光明科技有限公司",
  companyEn: "Shenzhen Brightlight Technology Co., Ltd.",
  contact: "张伟 / Zhang Wei",
  title: "外贸总监 / Export Director",
  phone: "+86 138 0000 0000",
  email: "zhangwei@brightlight.com",
  website: "www.brightlight.com",
  wechat: "brightlight_export",
  whatsapp: "+86 138 0000 0000",
  products: ["LED灯具", "LED灯带", "工业照明", "智能照明"],
  certifications: ["CE", "RoHS", "UL", "SAA"],
  languages: ["中文", "English", "Español", "Deutsch"]
};

// ── Module 2: AI独立站 ──────────────────────────────────
export const websiteTemplates = [
  { id: 1, name: "现代科技风", preview: "bg-gradient-to-br from-blue-900 to-slate-900", desc: "适合电子、科技类产品" },
  { id: 2, name: "简约商务风", preview: "bg-gradient-to-br from-gray-100 to-white", desc: "适合工业、B2B类产品" },
  { id: 3, name: "自然生态风", preview: "bg-gradient-to-br from-green-800 to-emerald-600", desc: "适合农业、食品类产品" },
  { id: 4, name: "奢华高端风", preview: "bg-gradient-to-br from-yellow-900 to-amber-700", desc: "适合奢侈品、高端定制" },
];

export const websiteLanguages = [
  { code: "en", name: "English", flag: "🇺🇸", status: "generated" },
  { code: "es", name: "Español", flag: "🇪🇸", status: "generated" },
  { code: "de", name: "Deutsch", flag: "🇩🇪", status: "generated" },
  { code: "fr", name: "Français", flag: "🇫🇷", status: "generated" },
  { code: "ar", name: "العربية", flag: "🇸🇦", status: "generated" },
  { code: "pt", name: "Português", flag: "🇧🇷", status: "generating" },
];

export const seoData = {
  keywords: [
    { kw: "LED strip lights manufacturer", volume: 18100, difficulty: 42, rank: 8 },
    { kw: "waterproof LED lights wholesale", volume: 9900, difficulty: 38, rank: 12 },
    { kw: "industrial LED lighting supplier", volume: 6600, difficulty: 45, rank: 15 },
    { kw: "smart LED lighting China", volume: 4400, difficulty: 35, rank: 6 },
    { kw: "LED flood lights OEM", volume: 3300, difficulty: 30, rank: 4 },
  ],
  traffic: [
    { month: "Jan", organic: 320, paid: 0 },
    { month: "Feb", organic: 580, paid: 0 },
    { month: "Mar", organic: 1240, paid: 0 },
    { month: "Apr", organic: 2100, paid: 0 },
    { month: "May", organic: 3800, paid: 0 },
  ],
  geoListings: [
    { platform: "Google AI Overview", status: "indexed", queries: 23 },
    { platform: "Bing Copilot", status: "indexed", queries: 18 },
    { platform: "Perplexity AI", status: "indexed", queries: 12 },
    { platform: "ChatGPT Browse", status: "pending", queries: 0 },
  ]
};

// ── Module 3: AI社媒 ──────────────────────────────────
export const socialPlatforms = [
  { id: "linkedin", name: "LinkedIn", icon: "💼", color: "#0A66C2", accounts: 2, followers: 3420, posts: 48 },
  { id: "facebook", name: "Facebook", icon: "📘", color: "#1877F2", accounts: 3, followers: 8900, posts: 124 },
  { id: "instagram", name: "Instagram", icon: "📸", color: "#E1306C", accounts: 2, followers: 12300, posts: 89 },
  { id: "tiktok", name: "TikTok", icon: "🎵", color: "#000000", accounts: 1, followers: 5600, posts: 32 },
  { id: "youtube", name: "YouTube", icon: "▶️", color: "#FF0000", accounts: 1, followers: 2100, posts: 18 },
];

export const generatedContents = [
  {
    id: 1,
    platform: "LinkedIn",
    type: "图文",
    lang: "English",
    content: "🌟 Introducing our latest IP68 waterproof LED strip lights — engineered for extreme environments. Whether it's underwater installations or outdoor architectural lighting, our LEDs deliver consistent brilliance. MOQ from 500m. DM for catalog! #LEDLighting #Manufacturing #Export",
    image: "product_led_strip.jpg",
    engagement: { likes: 234, comments: 18, shares: 45 }
  },
  {
    id: 2,
    platform: "Facebook",
    type: "图文",
    lang: "Español",
    content: "💡 ¿Buscas iluminación LED de alta calidad para tu proyecto? Somos fabricantes directos en China con certificaciones CE, RoHS y UL. Precios competitivos, MOQ flexible. ¡Contáctanos hoy! #IluminaciónLED #FabricantesChina #ExportaciónLED",
    image: "product_industrial.jpg",
    engagement: { likes: 189, comments: 24, shares: 67 }
  },
  {
    id: 3,
    platform: "Instagram",
    type: "短视频",
    lang: "English",
    content: "✨ Watch how our LED strip transforms any space in seconds! From warehouse to showroom — the same quality, the same reliability. Swipe to see the full installation. Link in bio for wholesale pricing.",
    image: "video_thumbnail.jpg",
    engagement: { likes: 892, comments: 56, shares: 123 }
  }
];

export const socialStats = {
  weekly: [
    { day: "Mon", impressions: 1200, clicks: 89, leads: 3 },
    { day: "Tue", impressions: 1800, clicks: 134, leads: 5 },
    { day: "Wed", impressions: 2400, clicks: 198, leads: 8 },
    { day: "Thu", impressions: 1600, clicks: 112, leads: 4 },
    { day: "Fri", impressions: 3200, clicks: 267, leads: 12 },
    { day: "Sat", impressions: 2800, clicks: 234, leads: 9 },
    { day: "Sun", impressions: 1400, clicks: 98, leads: 3 },
  ]
};

// ── Module 4: AI自动获客 ──────────────────────────────────
export const prospectCustomers = [
  { id: 1, company: "Luminos GmbH", country: "🇩🇪 Germany", contact: "Hans Mueller", title: "Procurement Manager", email: "h.mueller@luminos.de", phone: "+49 30 12345678", score: 92, tags: ["高意向", "大客户"], source: "LinkedIn" },
  { id: 2, company: "BrightSpace Inc.", country: "🇺🇸 USA", contact: "Sarah Johnson", title: "VP of Operations", email: "s.johnson@brightspace.com", phone: "+1 415 9876543", score: 88, tags: ["高意向", "新客户"], source: "Google" },
  { id: 3, company: "Eclairage Pro SARL", country: "🇫🇷 France", contact: "Pierre Dubois", title: "Directeur Achats", email: "p.dubois@eclairagepro.fr", phone: "+33 1 23456789", score: 85, tags: ["中意向"], source: "Facebook" },
  { id: 4, company: "Iluminex S.A.", country: "🇲🇽 Mexico", contact: "Carlos Rodriguez", title: "Gerente de Compras", email: "c.rodriguez@iluminex.mx", phone: "+52 55 87654321", score: 79, tags: ["中意向", "新客户"], source: "海关数据" },
  { id: 5, company: "Nordic Light AS", country: "🇳🇴 Norway", contact: "Erik Andersen", title: "Purchasing Director", email: "e.andersen@nordiclight.no", phone: "+47 22 345678", score: 95, tags: ["高意向", "VIP"], source: "LinkedIn" },
  { id: 6, company: "Luce Italia Srl", country: "🇮🇹 Italy", contact: "Marco Rossi", title: "Responsabile Acquisti", email: "m.rossi@luceitalia.it", phone: "+39 02 12345678", score: 72, tags: ["低意向"], source: "Instagram" },
  { id: 7, company: "AusBright Pty Ltd", country: "🇦🇺 Australia", contact: "James Wilson", title: "Supply Chain Manager", email: "j.wilson@ausbright.com.au", phone: "+61 2 98765432", score: 83, tags: ["中意向"], source: "Google" },
  { id: 8, company: "Gulf Lighting LLC", country: "🇦🇪 UAE", contact: "Ahmed Al-Rashid", title: "General Manager", email: "a.rashid@gulflighting.ae", phone: "+971 4 1234567", score: 91, tags: ["高意向", "大客户"], source: "海关数据" },
];

export const emailTemplates = [
  {
    id: 1,
    subject: "RE: LED Strip Lights - Exclusive Wholesale Pricing for {Company}",
    preview: "Dear {Name}, I noticed {Company} has been expanding its lighting product line...",
    openRate: 38.5,
    replyRate: 12.3,
  },
  {
    id: 2,
    subject: "Your Competitor is Already Using Our IP68 LED Technology",
    preview: "Hi {Name}, I wanted to reach out because several companies in the {Country} market...",
    openRate: 42.1,
    replyRate: 15.7,
  }
];

export const emailFunnelData = [
  { stage: "已发送", count: 500, color: "#2D7FF9" },
  { stage: "已送达", count: 478, color: "#5B9FFF" },
  { stage: "已打开", count: 189, color: "#B464F9" },
  { stage: "已点击", count: 67, color: "#F5A623" },
  { stage: "已回复", count: 28, color: "#2DC896" },
];

// ── Module 5: AI CRM ──────────────────────────────────
export const crmOpportunities = [
  {
    id: 1,
    company: "Nordic Light AS",
    country: "🇳🇴 Norway",
    contact: "Erik Andersen",
    value: "$85,000",
    stage: "qualified",
    score: 95,
    probability: 78,
    products: ["LED Strip Pro", "Industrial Flood"],
    lastContact: "2026-05-23",
    aiInsight: "该客户近期在LinkedIn发布了仓库扩建公告，采购需求强烈，建议优先跟进",
    locked: false
  },
  {
    id: 2,
    company: "Gulf Lighting LLC",
    country: "🇦🇪 UAE",
    contact: "Ahmed Al-Rashid",
    value: "$120,000",
    stage: "proposal",
    score: 91,
    probability: 65,
    products: ["Smart LED System", "Outdoor Flood"],
    lastContact: "2026-05-22",
    aiInsight: "客户已索取报价单，需在48小时内跟进，竞争对手Philips也在接触中",
    locked: false
  },
  {
    id: 3,
    company: "BrightSpace Inc.",
    country: "🇺🇸 USA",
    contact: "Sarah Johnson",
    value: "$45,000",
    stage: "negotiation",
    score: 88,
    probability: 55,
    products: ["LED Strip Standard"],
    lastContact: "2026-05-21",
    aiInsight: "价格谈判阶段，客户关注MOQ和交货期，建议提供灵活付款方案",
    locked: false
  },
  {
    id: 4,
    company: "Luminos GmbH",
    country: "🇩🇪 Germany",
    contact: "Hans Mueller",
    value: "$67,000",
    stage: "qualified",
    score: 92,
    probability: 70,
    products: ["Industrial LED", "Waterproof Series"],
    lastContact: "2026-05-20",
    aiInsight: "德国市场对CE认证要求严格，已确认我司认证齐全，客户满意度高",
    locked: true
  },
  {
    id: 5,
    company: "Eclairage Pro SARL",
    country: "🇫🇷 France",
    contact: "Pierre Dubois",
    value: "$38,000",
    stage: "prospect",
    score: 85,
    probability: 40,
    products: ["LED Strip Pro"],
    lastContact: "2026-05-19",
    aiInsight: "初次接触，客户对产品感兴趣但尚未明确需求，建议发送产品样品",
    locked: true
  },
  {
    id: 6,
    company: "AusBright Pty Ltd",
    country: "🇦🇺 Australia",
    contact: "James Wilson",
    value: "$52,000",
    stage: "proposal",
    score: 83,
    probability: 58,
    products: ["Outdoor LED", "Smart Dimmer"],
    lastContact: "2026-05-18",
    aiInsight: "澳大利亚市场SAA认证是关键，已提供认证文件，等待客户内部审批",
    locked: true
  },
];

export const kanbanStages = [
  { id: "prospect", label: "潜在客户", color: "#4A6080", count: 2 },
  { id: "qualified", label: "已确认", color: "#2D7FF9", count: 2 },
  { id: "proposal", label: "已报价", color: "#B464F9", count: 2 },
  { id: "negotiation", label: "谈判中", color: "#F5A623", count: 1 },
  { id: "closed_won", label: "已成交", color: "#2DC896", count: 3 },
];

export const crmMetrics = {
  totalOpportunities: 48,
  totalValue: "$1,240,000",
  avgDealSize: "$25,833",
  winRate: 34.2,
  avgCycledays: 28,
  thisMonthRevenue: "$186,000",
};

// ── Dashboard Stats ──────────────────────────────────
export const dashboardStats = {
  brain: { files: 5, chunks: 226, queries: 1840, langs: 6 },
  site: { sites: 3, pages: 48, traffic: 3800, keywords: 128 },
  social: { accounts: 9, posts: 311, followers: 32320, leads: 44 },
  leads: { prospects: 500, opened: 189, replied: 28, converted: 8 },
  crm: { opportunities: 48, value: "$1.24M", winRate: "34.2%", revenue: "$186K" },
};
