export interface User {
  id: number;
  email: string;
  created_at: string;
}

export interface Expense {
  id: number;
  user_id: number;
  amount: number;
  date: string;
  category_id: number;
  description?: string;
  type: "ponctuelle" | "récurrente";
  receipt_url?: string;
  start_date?: string;
  end_date?: string;
  created_at: string;
  category?: { name: string };
}

export interface Income {
  id: number;
  user_id: number;
  amount: number;
  date: string;
  source: string;
  description?: string;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  user_id?: number;
  is_default: boolean;
}

export interface Summary {
  totalExpenses: number;
  totalIncomes: number;
  balance: number;
  alert?: string;
  categoryTotals: { [key: string]: number };
}
