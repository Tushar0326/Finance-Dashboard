import { useMemo } from "react";
import { useStore } from "../store/useStore";
import SummaryCard from "../components/cards/SummaryCard";
import CategoryChart from "../components/charts/CategoryChart";
import BalanceChart from "../components/charts/BalanceChart";
import Insights from "../components/Insights";

export default function Dashboard() {
  const { transactions } = useStore();

  const { income, expenses, balance } = useMemo(() => {
    const inc = transactions
      .filter((t) => t.type === "income")
      .reduce((a, b) => a + b.amount, 0);
    const exp = transactions
      .filter((t) => t.type === "expense")
      .reduce((a, b) => a + b.amount, 0);
    return { income: inc, expenses: exp, balance: inc - exp };
  }, [transactions]);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard
          title="Net balance"
          value={balance}
          variant="balance"
          subtitle="Income minus expenses (all time)"
        />
        <SummaryCard
          title="Total income"
          value={income}
          variant="income"
          subtitle="Recorded inflows"
        />
        <SummaryCard
          title="Total expenses"
          value={expenses}
          variant="expense"
          subtitle="Recorded outflows"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BalanceChart />
        <CategoryChart />
      </div>

      <Insights />
    </div>
  );
}
