import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { motion } from "framer-motion";
import { useStore } from "../../store/useStore";
import { formatCurrency } from "../../utils/currency";
import { PIE_COLORS, chartTooltipStyle } from "./chartTheme";

export default function CategoryChart() {
  const { transactions, darkMode } = useStore();

  const data = Object.values(
    transactions.reduce((acc, curr) => {
      if (curr.type === "expense") {
        if (!acc[curr.category]) {
          acc[curr.category] = { name: curr.category, value: 0 };
        }
        acc[curr.category].value += curr.amount;
      }
      return acc;
    }, {})
  ).sort((a, b) => b.value - a.value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4 shadow-sm dark:bg-zinc-900/50 sm:p-5"
    >
      <div className="mb-2">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Spending by category
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Expense distribution
        </p>
      </div>

      {data.length === 0 ? (
        <div className="flex h-[240px] items-center justify-center rounded-xl border border-dashed border-zinc-200 text-sm text-zinc-400 dark:border-zinc-700">
          No expenses yet — spending breakdown will appear here
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={88}
              paddingAngle={2}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={PIE_COLORS[index % PIE_COLORS.length]}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={chartTooltipStyle(darkMode)}
              formatter={(value) => formatCurrency(value)}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  );
}
