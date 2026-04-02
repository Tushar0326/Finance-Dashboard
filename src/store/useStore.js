import { create } from "zustand";
import { persist } from "zustand/middleware";
import { transactions as initialData } from "../data/mockData";

export const useStore = create(
  persist(
    (set) => ({
      transactions: initialData,
      role: "viewer",
      darkMode: false,

      setRole: (role) => set({ role }),

      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      addTransaction: (txn) =>
        set((state) => ({
          transactions: [
            ...state.transactions,
            {
              ...txn,
              id: txn.id ?? `txn-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            },
          ],
        })),
    }),
    {
      name: "finance-dashboard",
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
      }),
    }
  )
);
