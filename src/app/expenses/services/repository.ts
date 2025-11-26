import { Expense, CreateExpenseDTO, ExpenseFilters } from "../models";
import { ExpenseAdapter } from "./adapters";
import { generateId, sleep } from "@/core/utils";
import { PaginatedResponse } from "@/core/types";

/**
 * Repository Pattern para Expenses
 */
export interface IExpenseRepository {
  getExpenses(filters: ExpenseFilters): Promise<PaginatedResponse<Expense>>;
  getExpenseById(id: string): Promise<Expense>;
  createExpense(data: CreateExpenseDTO): Promise<Expense>;
  updateExpense(id: string, data: Partial<Expense>): Promise<Expense>;
  deleteExpense(id: string): Promise<void>;
}

/**
 * Implementación del repositorio (Mock Data)
 */
export class ExpenseRepository implements IExpenseRepository {
  private mockExpenses: Expense[] = [
    {
      id: "1",
      description: "Compra de equipos de oficina",
      category: "Oficina",
      amount: 2500,
      date: "2025-11-15",
      status: "paid",
      paymentMethod: "Tarjeta de crédito",
      vendor: "Office Depot",
      notes: "Escritorios y sillas para nuevo equipo",
      createdAt: "2025-11-15T10:00:00Z",
      updatedAt: "2025-11-20T14:00:00Z",
    },
    {
      id: "2",
      description: "Transporte ejecutivo",
      category: "Transporte",
      amount: 150,
      date: "2025-11-20",
      status: "approved",
      paymentMethod: "Efectivo",
      vendor: "Uber",
      notes: "Viaje a reunión con cliente",
      createdAt: "2025-11-20T09:00:00Z",
      updatedAt: "2025-11-21T11:00:00Z",
    },
    {
      id: "3",
      description: "Servicio de hosting y dominio",
      category: "Tecnología",
      amount: 450,
      date: "2025-11-10",
      status: "paid",
      paymentMethod: "Transferencia",
      vendor: "AWS",
      notes: "Renovación anual",
      createdAt: "2025-11-10T08:00:00Z",
      updatedAt: "2025-11-10T08:00:00Z",
    },
    {
      id: "4",
      description: "Campaña de marketing digital",
      category: "Marketing",
      amount: 3200,
      date: "2025-11-18",
      status: "pending",
      paymentMethod: "Tarjeta de crédito",
      vendor: "Google Ads",
      notes: "Campaña Q4 2025",
      createdAt: "2025-11-18T12:00:00Z",
      updatedAt: "2025-11-18T12:00:00Z",
    },
  ];

  async getExpenses(filters: ExpenseFilters): Promise<PaginatedResponse<Expense>> {
    await sleep(300);

    let filtered = [...this.mockExpenses];

    // Filtro por búsqueda
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (exp) =>
          exp.description.toLowerCase().includes(search) ||
          exp.vendor?.toLowerCase().includes(search)
      );
    }

    // Filtro por categoría
    if (filters.category) {
      filtered = filtered.filter((exp) => exp.category === filters.category);
    }

    // Filtro por estado
    if (filters.status) {
      filtered = filtered.filter((exp) => exp.status === filters.status);
    }

    // Paginación
    const page = filters.page || 1;
    const pageSize = filters.pageSize || 10;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedData = filtered.slice(start, end);

    return {
      data: paginatedData,
      pagination: {
        page,
        pageSize,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / pageSize),
      },
    };
  }

  async getExpenseById(id: string): Promise<Expense> {
    await sleep(300);

    const expense = this.mockExpenses.find((exp) => exp.id === id);
    if (!expense) {
      throw new Error("Expense not found");
    }

    return ExpenseAdapter.toDomain(expense);
  }

  async createExpense(data: CreateExpenseDTO): Promise<Expense> {
    await sleep(500);

    const newExpense: Expense = {
      id: generateId(),
      ...data,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.mockExpenses.push(newExpense);
    return newExpense;
  }

  async updateExpense(id: string, data: Partial<Expense>): Promise<Expense> {
    await sleep(500);

    const index = this.mockExpenses.findIndex((exp) => exp.id === id);
    if (index === -1) {
      throw new Error("Expense not found");
    }

    this.mockExpenses[index] = {
      ...this.mockExpenses[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return this.mockExpenses[index];
  }

  async deleteExpense(id: string): Promise<void> {
    await sleep(300);

    const index = this.mockExpenses.findIndex((exp) => exp.id === id);
    if (index === -1) {
      throw new Error("Expense not found");
    }

    this.mockExpenses.splice(index, 1);
  }
}

// Exportar instancia única
export const expenseRepository = new ExpenseRepository();
