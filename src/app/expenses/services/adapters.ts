import { Expense } from "../models";

/**
 * Adapter para normalizar respuestas de API de Expenses
 */
export class ExpenseAdapter {
  static toDomain(apiResponse: any): Expense {
    return {
      id: apiResponse.id || "",
      description: apiResponse.description || "",
      category: apiResponse.category || "Otros",
      amount: apiResponse.amount || 0,
      date: apiResponse.date || "",
      status: apiResponse.status || "pending",
      paymentMethod: apiResponse.paymentMethod || apiResponse.payment_method || "",
      vendor: apiResponse.vendor || "",
      notes: apiResponse.notes || "",
      receipt: apiResponse.receipt || "",
      createdAt: apiResponse.createdAt || apiResponse.created_at || "",
      updatedAt: apiResponse.updatedAt || apiResponse.updated_at || "",
    };
  }

  static toAPI(expense: Partial<Expense>): any {
    return {
      description: expense.description,
      category: expense.category,
      amount: expense.amount,
      date: expense.date,
      status: expense.status,
      payment_method: expense.paymentMethod,
      vendor: expense.vendor,
      notes: expense.notes,
      receipt: expense.receipt,
    };
  }
}
