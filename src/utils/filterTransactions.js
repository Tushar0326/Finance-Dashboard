export function filterTransactions(transactions, filters) {
  const {
    search = "",
    typeFilter = "all",
    categoryFilter = "all",
    dateFrom = "",
    dateTo = "",
  } = filters;

  const q = search.trim().toLowerCase();

  return transactions.filter((t) => {
    const matchesSearch =
      !q ||
      t.category.toLowerCase().includes(q) ||
      String(t.amount).includes(q) ||
      t.date.includes(q);

    const matchesType =
      typeFilter === "all" ? true : t.type === typeFilter;

    const matchesCategory =
      categoryFilter === "all" ? true : t.category === categoryFilter;

    const matchesFrom = !dateFrom || t.date >= dateFrom;
    const matchesTo = !dateTo || t.date <= dateTo;

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesFrom &&
      matchesTo
    );
  });
}
