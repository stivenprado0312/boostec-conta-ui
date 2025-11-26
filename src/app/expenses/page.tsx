"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar, Navbar, Breadcrumb } from "@/components/layout";
import { Button, Table, Badge } from "@/components/ui";
import { useExpenses, useDeleteExpense } from "./hooks/useExpenses";
import { Expense, ExpenseCategory, ExpenseStatus } from "./models";
import { formatCurrency, formatDate } from "@/core/utils";
import { ROUTES, STATUS_COLORS, EXPENSE_CATEGORIES } from "@/core/constants";
import { Plus, Eye, Trash2 } from "lucide-react";

/**
 * Página de listado de Gastos
 */
export default function ExpensesPage() {
  const router = useRouter();
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<ExpenseStatus | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filters = {
    category: categoryFilter !== "all" ? categoryFilter : undefined,
    status: statusFilter !== "all" ? statusFilter : undefined,
    search: searchTerm || undefined,
  };

  const { data, isLoading } = useExpenses(filters);
  const deleteExpense = useDeleteExpense();

  const handleView = (expense: Expense) => {
    router.push(ROUTES.EXPENSES.DETAIL(expense.id));
  };

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar este gasto?")) {
      await deleteExpense.mutateAsync(id);
    }
  };

  const columns = [
    {
      key: "description",
      header: "Descripción",
      render: (item: Expense) => (
        <div>
          <p className="font-medium">{item.description}</p>
          {item.vendor && <p className="text-xs text-gray-500">{item.vendor}</p>}
        </div>
      ),
    },
    {
      key: "category",
      header: "Categoría",
      render: (item: Expense) => (
        <Badge variant="info" className="bg-blue-100 text-blue-700">
          {item.category}
        </Badge>
      ),
    },
    {
      key: "amount",
      header: "Monto",
      render: (item: Expense) => (
        <span className="font-semibold text-gray-900">{formatCurrency(item.amount)}</span>
      ),
    },
    {
      key: "date",
      header: "Fecha",
      render: (item: Expense) => formatDate(item.date),
    },
    {
      key: "paymentMethod",
      header: "Método de Pago",
    },
    {
      key: "status",
      header: "Estado",
      render: (item: Expense) => (
        <Badge className={STATUS_COLORS[item.status]}>{item.status}</Badge>
      ),
    },
    {
      key: "actions",
      header: "Acciones",
      render: (item: Expense) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleView(item)}
            className="rounded p-1 text-primary hover:bg-primary/10"
            title="Ver detalle"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleDelete(item.id)}
            className="rounded p-1 text-red-600 hover:bg-red-50"
            title="Eliminar"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Navbar />
        <main className="mt-16 p-6">
          <Breadcrumb />

          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-dark">Gastos</h1>
              <p className="mt-1 text-gray-600">Gestiona tus gastos y compras</p>
            </div>
            <Button onClick={() => router.push(ROUTES.EXPENSES.CREATE)}>
              <Plus className="mr-2 h-5 w-5" />
              Nuevo Gasto
            </Button>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Buscar por descripción o proveedor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input max-w-md flex-1"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as ExpenseCategory | "all")}
              className="form-input w-48"
            >
              <option value="all">Todas las categorías</option>
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ExpenseStatus | "all")}
              className="form-input w-48"
            >
              <option value="all">Todos los estados</option>
              <option value="pending">Pendiente</option>
              <option value="approved">Aprobado</option>
              <option value="rejected">Rechazado</option>
              <option value="paid">Pagado</option>
            </select>
          </div>

          {/* Table */}
          <Table
            columns={columns}
            data={data?.data || []}
            isLoading={isLoading}
            onRowClick={handleView}
            emptyMessage="No se encontraron gastos"
          />
        </main>
      </div>
    </div>
  );
}
