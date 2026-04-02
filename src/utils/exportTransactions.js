export function downloadJson(transactions, filename = "transactions.json") {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], {
    type: "application/json",
  });
  triggerDownload(blob, filename);
}

export function downloadCsv(transactions, filename = "transactions.csv") {
  if (transactions.length === 0) {
    const header = "id,date,amount,category,type\n";
    const blob = new Blob([header], { type: "text/csv;charset=utf-8" });
    triggerDownload(blob, filename);
    return;
  }

  const keys = ["id", "date", "amount", "category", "type"];
  const header = keys.join(",") + "\n";
  const rows = transactions.map((t) =>
    keys
      .map((k) => {
        const v = t[k];
        const s = String(v ?? "");
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      })
      .join(",")
  );
  const blob = new Blob([header + rows.join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  triggerDownload(blob, filename);
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
