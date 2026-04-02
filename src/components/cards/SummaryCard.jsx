import { motion } from "framer-motion";
import { formatCurrency } from "../../utils/currency";

const variants = {
  balance: "from-violet-500/10 to-indigo-500/5 border-violet-200/60 dark:border-violet-500/20",
  income: "from-emerald-500/10 to-teal-500/5 border-emerald-200/60 dark:border-emerald-500/20",
  expense: "from-rose-500/10 to-orange-500/5 border-rose-200/60 dark:border-rose-500/20",
};

export default function SummaryCard({ title, value, variant = "balance", subtitle }) {
  const grad = variants[variant] ?? variants.balance;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      whileHover={{ y: -2 }}
      className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${grad} p-5 shadow-sm transition-shadow hover:shadow-md dark:shadow-none`}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {title}
      </p>
      <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">
        {formatCurrency(value)}
      </p>
      {subtitle ? (
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{subtitle}</p>
      ) : null}
    </motion.div>
  );
}
