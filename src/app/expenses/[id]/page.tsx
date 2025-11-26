"use client";

import { useParams, useRouter } from "next/navigation";
import { Sidebar, Navbar, Breadcrumb } from "@/components/layout";
import { Button, Card, CardHeader, CardContent, Badge, PageLoader } from "@/components/ui";
import { useExpense } from "../hooks/useExpenses";
import { formatCurrency, formatDate } from "@/core/utils";
import { STATUS_COLORS } from "@/core/constants";
import { ArrowLeft, Edit, Receipt } from "lucide-react";

/**
 * Página de detalle de gasto
 */
export default function ExpenseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: expense, isLoading, error } = useExpense(id);

  if (isLoading) {
    return <PageLoader />;
  }

  if (error || !expense) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-red-600">Error al cargar el gasto</p>
      </div>
    );
  }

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
              <Button variant="ghost" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-5 w-5" />
                Volver
              </Button>
              <h1 className="mt-2 text-3xl font-bold text-gray-dark">
                Detalle del Gasto
              </h1>
              <div className="mt-2">
                <Badge className={STATUS_COLORS[expense.status]}>{expense.status}</Badge>
              </div>
            </div>
            <div className="flex gap-3">
              {expense.receipt && (
                <Button variant="secondary">
                  <Receipt className="mr-2 h-5 w-5" />
                  Ver Recibo
                </Button>
              )}
              <Button>
                <Edit className="mr-2 h-5 w-5" />
                Editar
              </Button>
            </div>
          </div>

          <div className="mx-auto max-w-3xl space-y-6">
            {/* Main Information */}
            <Card>
              <CardHeader title="Información del Gasto" />
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-gray-600">Descripción</p>
                    <p className="font-semibold text-gray-dark">{expense.description}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Categoría</p>
                    <Badge variant="info" className="mt-1 bg-blue-100 text-blue-700">
                      {expense.category}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Monto</p>
                    <p className="text-2xl font-bold text-red-600">
                      {formatCurrency(expense.amount)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Fecha</p>
                    <p className="font-medium text-gray-dark">{formatDate(expense.date)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card>
              <CardHeader title="Información de Pago" />
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-gray-600">Método de Pago</p>
                    <p className="font-medium text-gray-dark">{expense.paymentMethod}</p>
                  </div>
                  {expense.vendor && (
                    <div>
                      <p className="text-sm text-gray-600">Proveedor</p>
                      <p className="font-medium text-gray-dark">{expense.vendor}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            {expense.notes && (
              <Card>
                <CardHeader title="Notas" />
                <CardContent>
                  <p className="text-gray-700">{expense.notes}</p>
                </CardContent>
              </Card>
            )}

            {/* Metadata */}
            <Card>
              <CardHeader title="Información del Sistema" />
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-gray-600">Creado</p>
                    <p className="text-sm text-gray-dark">{formatDate(expense.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Última actualización</p>
                    <p className="text-sm text-gray-dark">{formatDate(expense.updatedAt)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
