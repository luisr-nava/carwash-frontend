// types/shop-dashboard.ts
export type IsoDate = string; // si preferís Date, podés parsear en el hook

export interface ShopMini {
  id: string;
  name: string;
  email: string;
}

export interface StatsPeriod {
  salesTotal: number;
  canceledSalesTotal: number;
  expensesTotal: number;
  canceledExpensesTotal: number;
}

export interface CashflowToday {
  id?: string;
  date?: IsoDate;
  openingCash?: number;
  closingCash?: number;
  totalSales?: number;
  totalExpenses?: number;
}

export interface LatestProduct {
  id: string;
  name: string;
  price: number;
  createdAt: IsoDate;
}

export interface LatestSale {
  id: string;
  amount: number;
  sale_date: IsoDate;
  is_canceled: boolean;
}

export interface LatestExpense {
  id: string;
  amount: number;
  expense_date: IsoDate;
  description?: string;
  is_canceled?: boolean;
}

export interface ShopDashboard {
  shop: ShopMini;
  stats: {
    today: StatsPeriod;
    month: StatsPeriod;
    productsCount: number;
  };
  cashflowToday: CashflowToday | null;
  latest: {
    products: LatestProduct[];
    sales: LatestSale[];
    expenses: LatestExpense[];
  };
}
