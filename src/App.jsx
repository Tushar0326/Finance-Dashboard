import { useEffect, useState } from "react";
import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import { useStore } from "./store/useStore";

export default function App() {
  const darkMode = useStore((s) => s.darkMode);
  const [view, setView] = useState("dashboard");

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  return (
    <AppLayout view={view} onViewChange={setView}>
      {view === "dashboard" ? <Dashboard /> : <Transactions />}
    </AppLayout>
  );
}
