export const PIE_COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#d946ef",
  "#ec4899",
  "#f43f5e",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#14b8a6",
];

export function chartAxisColor(dark) {
  return dark ? "#71717a" : "#a1a1aa";
}

export function chartGridColor(dark) {
  return dark ? "#27272a" : "#e4e4e7";
}

export function chartTooltipStyle(dark) {
  return {
    backgroundColor: dark ? "#18181b" : "#ffffff",
    border: `1px solid ${dark ? "#3f3f46" : "#e4e4e7"}`,
    borderRadius: "12px",
    fontSize: "12px",
    boxShadow: dark
      ? "0 10px 40px rgba(0,0,0,0.4)"
      : "0 10px 40px rgba(0,0,0,0.08)",
  };
}
