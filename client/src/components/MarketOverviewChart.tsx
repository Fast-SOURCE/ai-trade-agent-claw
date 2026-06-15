// Design: 数据新闻学 + 深色科技感 — 市场规模对比图和增长趋势图
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Cell,
} from "recharts";
import { marketSizeData, cagrData, growthProjection, modulesData } from "@/data/researchData";

const COLORS = {
  brain: "#00D4FF",
  site: "#00E5A0",
  social: "#B57BFF",
  leads: "#FFB800",
  crm: "#FF6B35",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-lg p-3 text-sm"
        style={{
          background: "oklch(0.18 0.04 240)",
          border: "1px solid oklch(0.72 0.19 220 / 0.3)",
          boxShadow: "0 8px 32px oklch(0 0 0 / 0.4)",
        }}
      >
        <p className="font-semibold mb-2 text-foreground">{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} style={{ color: entry.color }}>
            {entry.name}: ${typeof entry.value === "number" ? entry.value.toFixed(2) : entry.value}B
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CagrTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-lg p-3 text-sm"
        style={{
          background: "oklch(0.18 0.04 240)",
          border: "1px solid oklch(0.72 0.19 220 / 0.3)",
          boxShadow: "0 8px 32px oklch(0 0 0 / 0.4)",
        }}
      >
        <p className="font-semibold mb-1 text-foreground">{label}</p>
        <p style={{ color: payload[0]?.color || "#FFB800" }}>
          CAGR: {payload[0]?.value}%
        </p>
      </div>
    );
  }
  return null;
};

export function MarketSizeBarChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={marketSizeData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.04 240)" />
          <XAxis
            dataKey="name"
            tick={{ fill: "oklch(0.65 0.02 240)", fontSize: 12, fontFamily: "Noto Sans SC" }}
            axisLine={{ stroke: "oklch(0.25 0.04 240)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "oklch(0.65 0.02 240)", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v}B`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 12, color: "oklch(0.65 0.02 240)", fontFamily: "Noto Sans SC" }}
          />
          <Bar dataKey="2024年" fill="#00D4FF" opacity={0.8} radius={[4, 4, 0, 0]} />
          <Bar dataKey="2030年(预测)" fill="#FFB800" opacity={0.8} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CagrBarChart() {
  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={cagrData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.04 240)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: "oklch(0.65 0.02 240)", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: "oklch(0.65 0.02 240)", fontSize: 12, fontFamily: "Noto Sans SC" }}
            axisLine={false}
            tickLine={false}
            width={70}
          />
          <Tooltip content={<CagrTooltip />} />
          <Bar dataKey="cagr" radius={[0, 4, 4, 0]}>
            {cagrData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} opacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GrowthLineChart() {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={growthProjection} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.04 240)" />
          <XAxis
            dataKey="year"
            tick={{ fill: "oklch(0.65 0.02 240)", fontSize: 12, fontFamily: "JetBrains Mono" }}
            axisLine={{ stroke: "oklch(0.25 0.04 240)" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "oklch(0.65 0.02 240)", fontSize: 11, fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v}B`}
          />
          <Tooltip
            contentStyle={{
              background: "oklch(0.18 0.04 240)",
              border: "1px solid oklch(0.72 0.19 220 / 0.3)",
              borderRadius: "8px",
              fontSize: "12px",
              fontFamily: "Noto Sans SC",
            }}
            labelStyle={{ color: "oklch(0.85 0.01 240)", fontWeight: 600 }}
            formatter={(value: any, name: string) => [`$${Number(value).toFixed(2)}B`, name]}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: "oklch(0.65 0.02 240)", fontFamily: "Noto Sans SC" }}
          />
          <Line type="monotone" dataKey="brain" name="AI大脑" stroke={COLORS.brain} strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="site" name="AI独立站" stroke={COLORS.site} strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="social" name="AI社媒" stroke={COLORS.social} strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="leads" name="AI获客" stroke={COLORS.leads} strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="crm" name="AI CRM" stroke={COLORS.crm} strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RadarComparisonChart() {
  const radarData = [
    { subject: "市场规模", brain: 25, site: 31, social: 22, leads: 61, crm: 52 },
    { subject: "增长速度", brain: 100, site: 52, social: 91, leads: 61, crm: 70 },
    { subject: "竞争激烈度", brain: 60, site: 75, social: 80, leads: 85, crm: 70 },
    { subject: "技术成熟度", brain: 70, site: 80, social: 75, leads: 72, crm: 78 },
    { subject: "市场机会", brain: 85, site: 80, social: 75, leads: 90, crm: 85 },
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={radarData}>
          <PolarGrid stroke="oklch(0.25 0.04 240)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "oklch(0.65 0.02 240)", fontSize: 11, fontFamily: "Noto Sans SC" }}
          />
          <Radar name="AI大脑" dataKey="brain" stroke={COLORS.brain} fill={COLORS.brain} fillOpacity={0.15} />
          <Radar name="AI独立站" dataKey="site" stroke={COLORS.site} fill={COLORS.site} fillOpacity={0.15} />
          <Radar name="AI社媒" dataKey="social" stroke={COLORS.social} fill={COLORS.social} fillOpacity={0.15} />
          <Radar name="AI获客" dataKey="leads" stroke={COLORS.leads} fill={COLORS.leads} fillOpacity={0.15} />
          <Radar name="AI CRM" dataKey="crm" stroke={COLORS.crm} fill={COLORS.crm} fillOpacity={0.15} />
          <Legend
            wrapperStyle={{ fontSize: 11, color: "oklch(0.65 0.02 240)", fontFamily: "Noto Sans SC" }}
          />
          <Tooltip
            contentStyle={{
              background: "oklch(0.18 0.04 240)",
              border: "1px solid oklch(0.72 0.19 220 / 0.3)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
