"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { BUDGET_NEEDED, BUDGET_TOTAL } from "@/lib/data";
import { currency } from "@/lib/utils";

// Dark-mode categorical slots (blue, orange, aqua, yellow) from the validated
// reference palette — adjacent pairs clear CVD ΔE >= 8 and normal-vision ΔE >= 15.
const SERIES_COLORS = ["#3987e5", "#d95926", "#199e70", "#c98500"];

const chartData = [
  BUDGET_NEEDED.reduce<Record<string, number | string>>(
    (row, item) => {
      row[item.label] = item.amount;
      return row;
    },
    { name: "Travel Cost" }
  ),
];

type TooltipPayloadItem = {
  name: string;
  value: number;
  color: string;
};

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="glass rounded-xl px-4 py-3 text-sm">
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-ink-secondary">{entry.name}</span>
          <span className="ml-auto font-mono font-medium text-ink-primary">
            {currency.format(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function BudgetChart() {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Funding Needed
        </p>
        <p className="font-mono text-2xl font-semibold text-ink-primary">
          {currency.format(BUDGET_TOTAL)}
        </p>
      </div>

      <div className="mt-4 h-16 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            barCategoryGap={0}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          >
            <XAxis type="number" hide domain={[0, BUDGET_TOTAL]} />
            <YAxis type="category" dataKey="name" hide />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              content={<ChartTooltip />}
            />
            {BUDGET_NEEDED.map((item, i) => (
              <Bar
                key={item.label}
                dataKey={item.label}
                stackId="budget"
                fill={SERIES_COLORS[i]}
                radius={
                  i === 0
                    ? [8, 0, 0, 8]
                    : i === BUDGET_NEEDED.length - 1
                    ? [0, 8, 8, 0]
                    : [0, 0, 0, 0]
                }
              >
                {chartData.map((_, idx) => (
                  <Cell key={idx} />
                ))}
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Direct labels — mandatory at 4 series per the categorical series-count ladder */}
      <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
        {BUDGET_NEEDED.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: SERIES_COLORS[i] }}
            />
            <span className="text-ink-secondary">{item.label}</span>
            <span className="ml-auto font-mono text-ink-primary sm:ml-2">
              {currency.format(item.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
