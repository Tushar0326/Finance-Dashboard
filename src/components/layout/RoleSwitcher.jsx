import { Shield, Eye } from "lucide-react";
import { useStore } from "../../store/useStore";

export default function RoleSwitcher() {
  const { role, setRole } = useStore();

  return (
    <div className="flex items-center gap-1 rounded-xl border border-[var(--color-border-subtle)] bg-zinc-50/80 p-0.5 dark:bg-zinc-800/60">
      <button
        type="button"
        onClick={() => setRole("viewer")}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all sm:px-3 ${
          role === "viewer"
            ? "bg-white text-indigo-600 shadow-sm dark:bg-zinc-700 dark:text-indigo-300"
            : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
        }`}
      >
        <Eye className="h-3.5 w-3.5" aria-hidden />
        <span className="hidden sm:inline">Viewer</span>
      </button>
      <button
        type="button"
        onClick={() => setRole("admin")}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all sm:px-3 ${
          role === "admin"
            ? "bg-white text-indigo-600 shadow-sm dark:bg-zinc-700 dark:text-indigo-300"
            : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
        }`}
      >
        <Shield className="h-3.5 w-3.5" aria-hidden />
        <span className="hidden sm:inline">Admin</span>
      </button>
    </div>
  );
}
