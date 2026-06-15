// ============================================================
// Excel Export Utility (pure browser, no external dependency)
// Generates .csv files downloadable as Excel-compatible format
// ============================================================

function escapeCSV(val: unknown): string {
  const str = String(val ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildCSV(headers: string[], rows: unknown[][]): string {
  const lines = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.map(escapeCSV).join(",")),
  ];
  return "\uFEFF" + lines.join("\n"); // BOM for Excel UTF-8
}

function downloadCSV(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Leads export ─────────────────────────────────────────────
export interface LeadRow {
  id: number;
  company: string;
  country: string;
  contact: string;
  title: string;
  email: string;
  phone: string;
  score: number;
  tags: string[];
  source: string;
}

export function exportLeadsToExcel(leads: LeadRow[]) {
  const headers = [
    "编号", "公司名称", "所在国家", "联系人", "职位",
    "邮箱", "电话", "AI评分", "客户标签", "数据来源", "导出时间",
  ];
  const now = new Date().toLocaleString("zh-CN");
  const rows = leads.map((l, i) => [
    i + 1,
    l.company,
    l.country.replace(/^.+\s/, ""),
    l.contact,
    l.title,
    l.email,
    l.phone,
    l.score,
    l.tags.join(" | "),
    l.source,
    now,
  ]);
  const csv = buildCSV(headers, rows);
  const date = new Date().toISOString().slice(0, 10);
  downloadCSV(csv, `AI外贸获客_潜在客户列表_${date}.csv`);
}

// ── CRM opportunities export ─────────────────────────────────
export interface CRMRow {
  id: number;
  company: string;
  country: string;
  contact: string;
  value: string;
  stage: string;
  score: number;
  probability: number;
  products?: string[];
  product?: string;
  source?: string;
  lastContact: string;
  aiInsight?: string;
  locked?: boolean;
}

export function exportCRMToExcel(opportunities: CRMRow[]) {
  const headers = [
    "编号", "公司名称", "所在国家", "联系人",
    "商机金额(USD)", "销售阶段", "成交概率(%)",
    "产品/服务", "来源渠道", "最近联系时间", "导出时间",
  ];
  const now = new Date().toLocaleString("zh-CN");
  const rows = opportunities.map((o, i) => [
    i + 1,
    o.company,
    o.country,
    o.contact,
    o.value,
    o.stage,
    o.probability,
    o.product || (o.products ? o.products.join(" | ") : ""),
    o.source || "",
    o.lastContact,
    now,
  ]);
  const csv = buildCSV(headers, rows);
  const date = new Date().toISOString().slice(0, 10);
  downloadCSV(csv, `AI_CRM_商机列表_${date}.csv`);
}

// ── Pipeline summary export ──────────────────────────────────
export interface PipelineStage {
  stage: string;
  count: number;
  value: number;
  color: string;
}

export function exportPipelineSummary(stages: PipelineStage[]) {
  const headers = ["销售阶段", "商机数量", "总金额(USD)", "占比(%)"];
  const totalValue = stages.reduce((s, r) => s + r.value, 0);
  const rows = stages.map((s) => [
    s.stage,
    s.count,
    s.value,
    ((s.value / totalValue) * 100).toFixed(1),
  ]);
  const csv = buildCSV(headers, rows);
  const date = new Date().toISOString().slice(0, 10);
  downloadCSV(csv, `AI_CRM_销售管道汇总_${date}.csv`);
}
