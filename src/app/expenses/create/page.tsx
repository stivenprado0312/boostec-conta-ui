"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar, Navbar, Breadcrumb } from "@/components/layout";
import { Button, Input, Select, Card, CardHeader, CardContent } from "@/components/ui";
import { useCreateExpense } from "../hooks/useExpenses";
import { CreateExpenseDTO } from "../models";
import { ROUTES, EXPENSE_CATEGORIES, PAYMENT_METHODS } from "@/core/constants";
import { Save } from "lucide-react";

/**
 * Página para crear nuevo gasto
 */
export default function CreateExpensePage() {
  const router = useRouter();
  const createExpense = useCreateExpense();

  const [formData, setFormData] = useState<CreateExpenseDTO>({
    description: "",
    category: "Otros",
    amount: 0,
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "",
    vendor: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await createExpense.mutateAsync(formData);
      router.push(ROUTES.EXPENSES.LIST);
    } catch (error) {
      alert("Error al crear el gasto");
    }
  };

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Navbar />
        <main className="mt-16 p-6">
          <Breadcrumb />

          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-dark">Nuevo Gasto</h1>
            <p className="mt-1 text-gray-600">Registra un nuevo gasto o compra</p>
          </div>

          <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
            <div className="space-y-6">
              {/* Basic Information */}
              <Card>
                <CardHeader title="Información del Gasto" />
                <CardContent>
                  <div className="space-y-4">
                    <Input
                      label="Descripción"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      placeholder="Ej: Compra de material de oficina"
                      required
                    />

                    <Select
                      label="Categoría"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value as any })
                      }
                      options={EXPENSE_CATEGORIES.map((cat) => ({ value: cat, label: cat }))}
                      required
                    />

                    <Input
                      label="Monto"
                      type="number"
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData({ ...formData, amount: Number(e.target.value) })
                      }
                      min="0"
                      step="0.01"
                      required
                    />

                    <Input
                      label="Fecha"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Information */}
              <Card>
                <CardHeader title="Información de Pago" />
                <CardContent>
                  <div className="space-y-4">
                    <Select
                      label="Método de Pago"
                      value={formData.paymentMethod}
                      onChange={(e) =>
                        setFormData({ ...formData, paymentMethod: e.target.value })
                      }
                      options={PAYMENT_METHODS.map((method) => ({
                        value: method,
                        label: method,
                      }))}
                      required
                    />

                    <Input
                      label="Proveedor (Opcional)"
                      value={formData.vendor || ""}
                      onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
                      placeholder="Nombre del proveedor o comercio"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              <Card>
                <CardHeader title="Notas Adicionales (Opcional)" />
                <CardContent>
                  <textarea
                    className="form-input min-h-[100px] w-full"
                    placeholder="Añade notas o detalles adicionales sobre este gasto..."
                    value={formData.notes || ""}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <Button type="button" variant="secondary" onClick={() => router.back()}>
                  Cancelar
                </Button>
                <Button type="submit" isLoading={createExpense.isPending}>
                  <Save className="mr-2 h-5 w-5" />
                  Crear Gasto
                </Button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
