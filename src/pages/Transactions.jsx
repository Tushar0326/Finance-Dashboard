import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Download, FileJson, Table2 } from "lucide-react";
import { useStore } from "../store/useStore";
import { filterTransactions } from "../utils/filterTransactions";
import { downloadJson, downloadCsv } from "../utils/exportTransactions";
import { DEFAULT_CATEGORIES } from "../constants/categories";
import TransactionTable from "../components/transactions/TransactionTable";
import AddTransactionForm from "../components/transactions/AddTransactionForm";

function categoryOptions(transactions) {
  const fromData = [...new Set(transactions.map((t) => t.category))];
  return [...new Set([...DEFAULT_CATEGORIES, ...fromData])].sort();
}

export default function Transactions() {
  const { transactions } = useStore();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = useMemo(
    () =>
      filterTransactions(transactions, {
        search,
        typeFilter,
        categoryFilter,
        dateFrom,
        dateTo,
      }),
    [transactions, search, typeFilter, categoryFilter, dateFrom, dateTo]
  );

  const categories = useMemo(
    () => categoryOptions(transactions),
    [transactions]
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {filtered.length} of {transactions.length} transactions
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <AddTransactionForm />
          <button
            type="button"
            onClick={() => downloadJson(filtered)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <FileJson className="h-4 w-4" aria-hidden />
            JSON
          </button>
          <button
            type="button"
            onClick={() => downloadCsv(filtered)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <Table2 className="h-4 w-4" aria-hidden />
            CSV
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] p-4 shadow-sm dark:bg-zinc-900/40 sm:p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div className="sm:col-span-2 lg:col-span-2">
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Search
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                placeholder="Category, amount, date…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-white py-2.5 pl-10 pr-3 text-sm outline-none ring-indigo-500/0 transition focus:ring-2 focus:ring-indigo-500/30 dark:bg-zinc-800"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Type
            </label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2.5 text-sm dark:bg-zinc-800"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2.5 text-sm dark:bg-zinc-800"
            >
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
              From
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2.5 text-sm dark:bg-zinc-800"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">
              To
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--color-border-subtle)] bg-white px-3 py-2.5 text-sm dark:bg-zinc-800"
            />
          </div>
        </div>
        {(search ||
          typeFilter !== "all" ||
          categoryFilter !== "all" ||
          dateFrom ||
          dateTo) && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setTypeFilter("all");
              setCategoryFilter("all");
              setDateFrom("");
              setDateTo("");
            }}
            className="mt-4 text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
          >
            Clear all filters
          </button>
        )}
      </motion.div>

      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <Download className="h-3.5 w-3.5" aria-hidden />
        Exports use the filtered list shown below.
      </div>

      <TransactionTable rows={filtered} />
    </div>
  );
}
