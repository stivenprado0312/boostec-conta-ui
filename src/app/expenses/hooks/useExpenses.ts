"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { expenseRepository } from "../services/repository";
import { ExpenseFilters, CreateExpenseDTO, Expense } from "../models";

/**
 * Hook para listar gastos
 */
export function useExpenses(filters: ExpenseFilters = {}) {
  return useQuery({
    queryKey: ["expenses", filters],
    queryFn: () => expenseRepository.getExpenses(filters),
  });
}

/**
 * Hook para obtener un gasto específico
 */
export function useExpense(id: string) {
  return useQuery({
    queryKey: ["expense", id],
    queryFn: () => expenseRepository.getExpenseById(id),
    enabled: !!id,
  });
}

/**
 * Hook para crear gasto
 */
export function useCreateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateExpenseDTO) => expenseRepository.createExpense(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}

/**
 * Hook para actualizar gasto
 */
export function useUpdateExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Expense> }) =>
      expenseRepository.updateExpense(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["expense", variables.id] });
    },
  });
}

/**
 * Hook para eliminar gasto
 */
export function useDeleteExpense() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => expenseRepository.deleteExpense(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
    },
  });
}
