import { create } from "zustand";
import type { ExpensesEntity } from "./types/expense.entity";
import { devtools } from "zustand/middleware";
import { useExpenseSlice } from "./slices/expense.slice";

export const expensesStore = create<ExpensesEntity>()(
  devtools(
    (...a) => {
      const initialState = {
        ...useExpenseSlice(...a),
      };
      return {
        ...initialState,
      };
    },
    { name: "Expenses Store" },
  ),
);
