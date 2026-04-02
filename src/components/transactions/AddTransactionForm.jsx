import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useStore } from "../../store/useStore";
import { DEFAULT_CATEGORIES } from "../../constants/categories";

function uniqueCategories(transactions) {
  const fromData = [...new Set(transactions.map((t) => t.category))];
  return [...new Set([...DEFAULT_CATEGORIES, ...fromData])].sort();
}

export default function AddTransactionForm() {
  const { transactions, role, addTransaction } = useStore();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(DEFAULT_CATEGORIES[0]);
  const [type, setType] = useState("expense");
  const [error, setError] = useState("");

  if (role !== "admin") return null;

  const categories = uniqueCategories(transactions);

  function handleSubmit(e) {
    e.preventDefault();
    const n = Number(amount);
    if (!Number.isFinite(n) || n <= 0) {
      setError("Enter a valid amount greater than zero.");
      return;
    }
    setError("");
    addTransaction({
      date,
      amount: Math.round(n * 100) / 100,
      category: category.trim() || "Uncategorized",
      type,
    });
    setAmount("");
    setOpen(false);
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-500 active:scale-[0.98]"
      >
        <Plus className="h-4 w-4" aria-hidden />
        Add transaction
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="backdrop"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              aria-label="Close"
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-tx-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="fixed left-1/2 top-[10%] z-50 w-[min(100%,24rem)] -translate-x-1/2 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-5 shadow-2xl dark:bg-zinc-900 sm:top-[15%]"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 id="add-tx-title" className="text-lg font-semibold">
                  New transaction
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  aria-label="Close dialog"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Type
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    {["income", "expense"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        className={`flex-1 rounded-xl py-2 text-sm font-medium capitalize transition ${
                          type === t
                            ? t === "income"
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                              : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                            : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="tx-date"
                    className="block text-xs font-medium text-zinc-500 dark:text-zinc-400"
                  >
                    Date
                  </label>
                  <input
                    id="tx-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm dark:bg-zinc-800"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="tx-amount"
                    className="block text-xs font-medium text-zinc-500 dark:text-zinc-400"
                  >
                    Amount (INR)
                  </label>
                  <input
                    id="tx-amount"
                    type="number"
                    min="0"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm tabular-nums dark:bg-zinc-800"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="tx-category"
                    className="block text-xs font-medium text-zinc-500 dark:text-zinc-400"
                  >
                    Category
                  </label>
                  <select
                    id="tx-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm dark:bg-zinc-800"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                {error ? (
                  <p className="text-sm text-rose-600 dark:text-rose-400">
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
                >
                  Save transaction
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
