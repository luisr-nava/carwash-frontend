export interface Expense {
  expense_date: Date;
  description: string;
  amount: number;
  is_canceled: boolean;
  shop_id: string;
  id: string;
}

export interface ExpenseMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ExpenseResponse {
  items: Expense[];
  meta: ExpenseMeta;
}

export interface ParamsExpense {
  search?: string;
  limit?: number;
  page?: number;
  dateFrom?: string;
  dateTo?: string;
}

export interface CreateExpenseDto
  extends Pick<Expense, "description" | "amount"> {}

export interface UpdateExpenseDto
  extends Pick<Expense, "description" | "amount" | "is_canceled"> {}

