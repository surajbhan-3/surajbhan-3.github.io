import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { skillCategories } from "../../data/skills";

const COLORS = [
  "#0284C7",
  "#4F46E5",
  "#059669",
  "#0D9488",
  "#7C3AED",
  "#D97706",
  "#334155",
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 shadow-lg text-xs max-w-xs">
      <div className="font-bold text-slate-900 mb-1">{item.category}</div>
      <div className="font-mono text-sky-700 font-semibold mb-1">
        {item.count} verified technologies
      </div>
      <div className="text-[11px] text-slate-500 font-mono leading-relaxed">
        {item.skillsList}
      </div>
    </div>
  );
}

export default function StackDistributionChart() {
  const chartData = skillCategories.map((group) => ({
    category: group.category.replace("Cloud and Integrations", "Cloud & APIs"),
    count: group.skills.length,
    skillsList: group.skills.join(" • "),
  }));

  return (
    <div className="w-full h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
        >
          <XAxis
            type="number"
            allowDecimals={false}
            tick={{ fontSize: 11, fill: "#64748B", fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            dataKey="category"
            type="category"
            width={110}
            tick={{ fontSize: 11, fill: "#0F172A", fontFamily: "JetBrains Mono" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(2,132,199,0.06)" }} />
          <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={20}>
            {chartData.map((_, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
