import { motion } from "framer-motion";
import { TrendingDown, PiggyBank, Lightbulb, ArrowUpRight } from "lucide-react";
import { useStore } from "../store/useStore";
import { formatCurrency } from "../utils/currency";

export default function Insights() {
  const { transactions } = useStore();

  const categoryTotals = transactions.reduce((acc, t) => {
    if (t.type === "expense") {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
    }
    return acc;
  }, {});

  const sortedCategories = Object.entries(categoryTotals).sort(
    (a, b) => b[1] - a[1]
  );
  const highestCategory = sortedCategories[0];

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const savingsRate =
    totalIncome > 0
      ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
      : null;

  const observations = [];
  if (highestCategory) {
    observations.push(
      `${highestCategory[0]} leads your spending at ${formatCurrency(highestCategory[1])}.`
    );
  }
  if (savingsRate !== null && totalIncome > 0) {
    if (savingsRate >= 20) {
      observations.push(
        `You are saving about ${savingsRate}% of income — strong cash flow discipline.`
      );
    } else if (savingsRate >= 0) {
      observations.push(
        `Savings rate is ${savingsRate}% — consider trimming discretionary categories if you want more buffer.`
      );
    } else {
      observations.push(
        "Expenses exceed income in this dataset — review large outflows and recurring bills."
      );
    }
  }
  if (observations.length === 0) {
    observations.push(
      "Add income and expenses to unlock personalized observations."
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-5 shadow-sm dark:bg-zinc-900/50"
    >
      <div className="flex items-center gap-2 border-b border-[var(--color-border-subtle)] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <Lightbulb className="h-5 w-5" aria-hidden />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Insights
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Quick read on your money
          </p>
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        <li className="flex gap-3 rounded-xl bg-zinc-50/80 p-3 dark:bg-zinc-800/40">
          <TrendingDown
            className="h-5 w-5 shrink-0 text-rose-500 dark:text-rose-400"
            aria-hidden
          />
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Highest spending category
            </p>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {highestCategory ? (
                <>
                  {highestCategory[0]}{" "}
                  <span className="font-normal text-zinc-500">
                    ({formatCurrency(highestCategory[1])})
                  </span>
                </>
              ) : (
                <span className="font-normal text-zinc-400">No expense data</span>
              )}
            </p>
          </div>
        </li>

        <li className="flex gap-3 rounded-xl bg-zinc-50/80 p-3 dark:bg-zinc-800/40">
          <PiggyBank
            className="h-5 w-5 shrink-0 text-violet-500 dark:text-violet-400"
            aria-hidden
          />
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Total expenses
            </p>
            <p className="text-sm font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {formatCurrency(totalExpenses)}
            </p>
          </div>
        </li>

        <li className="flex gap-3 rounded-xl border border-dashed border-zinc-200 p-3 dark:border-zinc-700">
          <ArrowUpRight
            className="h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-400"
            aria-hidden
          />
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Observations
            </p>
            <ul className="mt-1 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {observations.map((line, i) => (
                <li key={i} className="leading-snug">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ul>
    </motion.section>
  );
}
