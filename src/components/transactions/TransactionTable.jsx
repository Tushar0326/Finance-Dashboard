import { motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { formatCurrency } from "../../utils/currency";

export default function TransactionTable({ rows }) {
  if (rows.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/50 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900/30"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-200/80 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          <Inbox className="h-7 w-7" aria-hidden />
        </div>
        <p className="mt-4 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          No transactions match your filters
        </p>
        <p className="mt-1 max-w-sm text-xs text-zinc-500 dark:text-zinc-400">
          Try clearing search, widening the date range, or changing category and
          type filters.
        </p>
      </motion.div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] shadow-sm md:block dark:bg-zinc-900/40">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] bg-zinc-50/80 dark:bg-zinc-800/50">
                <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                  Date
                </th>
                <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                  Category
                </th>
                <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                  Amount
                </th>
                <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
                  Type
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t, i) => (
                <motion.tr
                  key={t.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: Math.min(i * 0.02, 0.3) }}
                  className="border-b border-[var(--color-border-subtle)] last:border-0 transition-colors hover:bg-indigo-500/[0.03] dark:hover:bg-white/[0.03]"
                >
                  <td className="whitespace-nowrap px-4 py-3 tabular-nums text-zinc-700 dark:text-zinc-300">
                    {t.date}
                  </td>
                  <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">
                    {t.category}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                    {formatCurrency(t.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        t.type === "income"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <ul className="space-y-3 md:hidden">
        {rows.map((t, i) => (
          <motion.li
            key={t.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.03, 0.25) }}
            className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4 shadow-sm dark:bg-zinc-900/40"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {t.category}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t.date}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${
                  t.type === "income"
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                    : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                }`}
              >
                {t.type}
              </span>
            </div>
            <p className="mt-3 text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {formatCurrency(t.amount)}
            </p>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
