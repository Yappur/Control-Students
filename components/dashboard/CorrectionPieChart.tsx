"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

type ChartDataItem = {
  name: string;
  value: number;
};

type Props = {
  title: string;
  data: ChartDataItem[];
  colors: string[];
};

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: ChartDataItem }> }) {
  if (!active || !payload || payload.length === 0) return null;

  const item = payload[0];
  const total = payload.reduce((sum, p) => sum + p.value, 0);
  const percentage = total > 0 ? Math.round((item.value / total) * 100) : 0;

  return (
    <div className="rounded-md border border-foreground/10 bg-background px-3 py-2 text-sm shadow-sm">
      <p className="font-medium">{item.name}</p>
      <p className="text-foreground/70">
        {item.value} ({percentage}%)
      </p>
    </div>
  );
}

function CustomLegend({ payload }: { payload?: Array<{ value: string; color: string }> }) {
  if (!payload) return null;

  return (
    <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
      {payload.map((entry) => (
        <div className="flex items-center gap-1.5" key={entry.value}>
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-foreground/70">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export function CorrectionPieChart({ title, data, colors }: Props) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="rounded-md border border-foreground/10 bg-foreground/[0.03] p-4">
      <h3 className="mb-4 text-sm font-medium text-foreground/70">{title}</h3>
      {total === 0 ? (
        <p className="py-8 text-center text-sm text-foreground/50">Sin datos</p>
      ) : (
        <ResponsiveContainer height={220} width="100%">
          <PieChart>
            <Pie
              cx="50%"
              cy="50%"
              data={data}
              dataKey="value"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((_, index) => (
                <Cell fill={colors[index % colors.length]} key={`cell-${index}`} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
