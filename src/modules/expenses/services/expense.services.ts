import api from "@/config/axios";
import type {
  CreateExpenseDto,
  Expense,
  ExpenseResponse,
  ParamsExpense,
  UpdateExpenseDto,
} from "../interfaces";
import { cleanParams } from "@/helpers";

export const fetchExpenses = async (
  params: ParamsExpense,
): Promise<ExpenseResponse> => {
  const path = "/expenses";
  const resp = await api.get(path, { params: cleanParams(params) });
  if (!resp) throw new Error("Failed to fetch expenses");
  return resp.data;
};

export const createExpense = async (
  data: CreateExpenseDto,
): Promise<Expense> => {
  const path = "/expenses";
  const resp = await api.post(path, data);
  if (!resp) throw new Error("Failed to create expense");
  return resp.data;
};

export const updateExpense = async (
  id: string,
  data: Partial<UpdateExpenseDto>,
): Promise<Expense> => {
  const path = `/expenses/${id}`;
  const resp = await api.patch(path, data);
  if (!resp) throw new Error("Failed to update expense");
  return resp.data;
};
