/**
 * Modelos de dominio para Expenses (Gastos)
 */

export type ExpenseStatus = "pending" | "approved" | "rejected" | "paid";

export type ExpenseCategory =
  | "Oficina"
  | "Transporte"
  | "Servicios"
  | "Marketing"
  | "Personal"
  | "Tecnología"
  | "Otros";

export interface Expense {
  id: string;
  description: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  status: ExpenseStatus;
  paymentMethod: string;
  vendor?: string;
  notes?: string;
  receipt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExpenseDTO {
  description: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  paymentMethod: string;
  vendor?: string;
  notes?: string;
}

export interface ExpenseFilters {
  search?: string;
  category?: ExpenseCategory;
  status?: ExpenseStatus;
  page?: number;
  pageSize?: number;
}
