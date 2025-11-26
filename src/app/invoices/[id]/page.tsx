"use client";

import { useParams, useRouter } from "next/navigation";
import { Sidebar, Navbar, Breadcrumb } from "@/components/layout";
import { Button, Card, CardHeader, CardContent, Badge, PageLoader } from "@/components/ui";
import { useInvoice } from "../hooks/useInvoices";
import { formatCurrency, formatDate } from "@/core/utils";
import { ROUTES, STATUS_COLORS } from "@/core/constants";
import { ArrowLeft, Edit, Download } from "lucide-react";

/**
 * Página de detalle de factura
 */
export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { data: invoice, isLoading, error } = useInvoice(id);

  if (isLoading) {
    return <PageLoader />;
  }

  if (error || !invoice) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-red-600">Error al cargar la factura</p>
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
                Factura {invoice.number}
              </h1>
              <div className="mt-2">
                <Badge className={STATUS_COLORS[invoice.status]}>{invoice.status}</Badge>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary">
                <Download className="mr-2 h-5 w-5" />
                Descargar PDF
              </Button>
              <Button>
                <Edit className="mr-2 h-5 w-5" />
                Editar
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Client Information */}
              <Card>
                <CardHeader title="Información del Cliente" />
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-gray-600">Cliente</p>
                      <p className="font-semibold text-gray-dark">{invoice.clientName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="text-gray-dark">{invoice.clientEmail}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Items */}
              <Card>
                <CardHeader title="Productos / Servicios" />
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr>
                          <th className="pb-3 text-left text-sm font-semibold text-gray-700">
                            Descripción
                          </th>
                          <th className="pb-3 text-right text-sm font-semibold text-gray-700">
                            Cantidad
                          </th>
                          <th className="pb-3 text-right text-sm font-semibold text-gray-700">
                            Precio Unit.
                          </th>
                          <th className="pb-3 text-right text-sm font-semibold text-gray-700">
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoice.items.map((item) => (
                          <tr key={item.id} className="border-b last:border-0">
                            <td className="py-3 text-gray-dark">{item.description}</td>
                            <td className="py-3 text-right">{item.quantity}</td>
                            <td className="py-3 text-right">
                              {formatCurrency(item.unitPrice)}
                            </td>
                            <td className="py-3 text-right font-medium">
                              {formatCurrency(item.total)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals */}
                  <div className="mt-6 space-y-2 border-t pt-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-medium">{formatCurrency(invoice.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Impuestos:</span>
                      <span className="font-medium">{formatCurrency(invoice.tax)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2 text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-primary">{formatCurrency(invoice.total)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              {invoice.notes && (
                <Card>
                  <CardHeader title="Notas" />
                  <CardContent>
                    <p className="text-gray-700">{invoice.notes}</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader title="Detalles" />
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Fecha de Emisión</p>
                      <p className="font-medium text-gray-dark">
                        {formatDate(invoice.date)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Fecha de Vencimiento</p>
                      <p className="font-medium text-gray-dark">
                        {formatDate(invoice.dueDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Creada</p>
                      <p className="text-sm text-gray-dark">
                        {formatDate(invoice.createdAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Última actualización</p>
                      <p className="text-sm text-gray-dark">
                        {formatDate(invoice.updatedAt)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
