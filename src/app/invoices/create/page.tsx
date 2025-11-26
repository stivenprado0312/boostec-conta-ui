"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar, Navbar, Breadcrumb } from "@/components/layout";
import { Button, Input, Card, CardHeader, CardContent } from "@/components/ui";
import { useCreateInvoice } from "../hooks/useInvoices";
import { CreateInvoiceDTO, InvoiceItem } from "../models";
import { ROUTES } from "@/core/constants";
import { Plus, Trash2, Save } from "lucide-react";
import { generateId } from "@/core/utils";

/**
 * Página para crear nueva factura
 */
export default function CreateInvoicePage() {
  const router = useRouter();
  const createInvoice = useCreateInvoice();

  const [formData, setFormData] = useState({
    clientName: "",
    clientEmail: "",
    date: new Date().toISOString().split("T")[0],
    dueDate: "",
    tax: 19,
    notes: "",
  });

  const [items, setItems] = useState<Array<Omit<InvoiceItem, "id" | "total">>>([
    { description: "", quantity: 1, unitPrice: 0 },
  ]);

  const handleAddItem = () => {
    setItems([...items, { description: "", quantity: 1, unitPrice: 0 }]);
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (
    index: number,
    field: keyof Omit<InvoiceItem, "id" | "total">,
    value: string | number
  ) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * (formData.tax / 100);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const invoiceData: CreateInvoiceDTO = {
      ...formData,
      items: items.filter((item) => item.description && item.quantity && item.unitPrice),
    };

    try {
      await createInvoice.mutateAsync(invoiceData);
      router.push(ROUTES.INVOICES.LIST);
    } catch (error) {
      alert("Error al crear la factura");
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
            <h1 className="text-3xl font-bold text-gray-dark">Nueva Factura</h1>
            <p className="mt-1 text-gray-600">Crea una nueva factura de venta</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Client Information */}
              <Card>
                <CardHeader title="Información del Cliente" />
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Input
                      label="Nombre del Cliente"
                      value={formData.clientName}
                      onChange={(e) =>
                        setFormData({ ...formData, clientName: e.target.value })
                      }
                      required
                    />
                    <Input
                      label="Email del Cliente"
                      type="email"
                      value={formData.clientEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, clientEmail: e.target.value })
                      }
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Invoice Dates */}
              <Card>
                <CardHeader title="Fechas" />
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    <Input
                      label="Fecha de Emisión"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      required
                    />
                    <Input
                      label="Fecha de Vencimiento"
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Items */}
              <Card>
                <CardHeader
                  title="Productos/Servicios"
                  action={
                    <Button type="button" size="sm" onClick={handleAddItem}>
                      <Plus className="mr-1 h-4 w-4" />
                      Agregar
                    </Button>
                  }
                />
                <CardContent>
                  <div className="space-y-4">
                    {items.map((item, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="flex-1">
                          <Input
                            placeholder="Descripción"
                            value={item.description}
                            onChange={(e) =>
                              handleItemChange(index, "description", e.target.value)
                            }
                            required
                          />
                        </div>
                        <div className="w-24">
                          <Input
                            type="number"
                            placeholder="Cant."
                            value={item.quantity}
                            onChange={(e) =>
                              handleItemChange(index, "quantity", Number(e.target.value))
                            }
                            min="1"
                            required
                          />
                        </div>
                        <div className="w-32">
                          <Input
                            type="number"
                            placeholder="Precio"
                            value={item.unitPrice}
                            onChange={(e) =>
                              handleItemChange(index, "unitPrice", Number(e.target.value))
                            }
                            min="0"
                            step="0.01"
                            required
                          />
                        </div>
                        <div className="flex w-32 items-center font-semibold">
                          ${(item.quantity * item.unitPrice).toFixed(2)}
                        </div>
                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(index)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="mt-6 space-y-2 border-t pt-4">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span className="font-medium">${calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Impuesto:</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={formData.tax}
                          onChange={(e) =>
                            setFormData({ ...formData, tax: Number(e.target.value) })
                          }
                          className="w-16 rounded border px-2 py-1 text-right"
                          min="0"
                          max="100"
                        />
                        <span>%</span>
                        <span className="font-medium">${calculateTax().toFixed(2)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between border-t pt-2 text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-primary">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              <Card>
                <CardHeader title="Notas (Opcional)" />
                <CardContent>
                  <textarea
                    className="form-input min-h-[100px] w-full"
                    placeholder="Notas adicionales..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex justify-end gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => router.back()}
                >
                  Cancelar
                </Button>
                <Button type="submit" isLoading={createInvoice.isPending}>
                  <Save className="mr-2 h-5 w-5" />
                  Crear Factura
                </Button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
