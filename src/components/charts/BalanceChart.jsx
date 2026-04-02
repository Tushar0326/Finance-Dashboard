import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currency";
import { chartAxisColor, chartGridColor, chartTooltipStyle } from "./chartTheme";

export default function BalanceChart() {
  const { transactions, darkMode } = useStore();

  const sorted = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const data = sorted.reduce((acc, t) => {
    const previousBalance = acc.length ? acc[acc.length - 1].balance : 0;
    const balance =
      previousBalance + (t.type === "income" ? t.amount : -t.amount);

    acc.push({
      date: t.date,
      balance,
      label: t.date.slice(5),
    });

    return acc;
  }, []);

  const axis = chartAxisColor(darkMode);
  const grid = chartGridColor(darkMode);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4 shadow-sm dark:bg-zinc-900/50 sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Balance trend
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Running balance after each transaction
          </p>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="flex h-[220px] items-center justify-center rounded-xl border border-dashed border-zinc-200 text-sm text-zinc-400 dark:border-zinc-700">
          Add transactions to see your balance over time
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: axis, fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: grid }}
            />
            <YAxis
              tick={{ fill: axis, fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) =>
                v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)
              }
            />
            <Tooltip
              contentStyle={chartTooltipStyle(darkMode)}
              labelFormatter={(_label, payload) =>
                payload?.[0]?.payload?.date ?? ""
              }
              formatter={(value) => [formatCurrency(value), "Balance"]}
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#6366f1"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: "#6366f1", stroke: "#fff", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}
