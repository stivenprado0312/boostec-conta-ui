"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar, Navbar, Breadcrumb } from "@/components/layout";
import { Button, Table, Badge } from "@/components/ui";
import { useInvoices, useDeleteInvoice } from "./hooks/useInvoices";
import { Invoice, InvoiceStatus } from "./models";
import { formatCurrency, formatDate } from "@/core/utils";
import { ROUTES, STATUS_COLORS } from "@/core/constants";
import { Plus, Eye, Trash2 } from "lucide-react";

/**
 * Página de listado de Facturas
 */
export default function InvoicesPage() {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filters = {
    status: statusFilter !== "all" ? statusFilter : undefined,
    search: searchTerm || undefined,
  };

  const { data, isLoading } = useInvoices(filters);
  const deleteInvoice = useDeleteInvoice();

  const handleView = (invoice: Invoice) => {
    router.push(ROUTES.INVOICES.DETAIL(invoice.id));
  };

  const handleDelete = async (id: string) => {
    if (confirm("¿Estás seguro de eliminar esta factura?")) {
      await deleteInvoice.mutateAsync(id);
    }
  };

  const columns = [
    {
      key: "number",
      header: "Número",
      render: (item: Invoice) => (
        <span className="font-mono font-semibold">{item.number}</span>
      ),
    },
    {
      key: "clientName",
      header: "Cliente",
      render: (item: Invoice) => (
        <div>
          <p className="font-medium">{item.clientName}</p>
          <p className="text-xs text-gray-500">{item.clientEmail}</p>
        </div>
      ),
    },
    {
      key: "date",
      header: "Fecha",
      render: (item: Invoice) => formatDate(item.date),
    },
    {
      key: "dueDate",
      header: "Vencimiento",
      render: (item: Invoice) => formatDate(item.dueDate),
    },
    {
      key: "total",
      header: "Total",
      render: (item: Invoice) => (
        <span className="font-semibold">{formatCurrency(item.total)}</span>
      ),
    },
    {
      key: "status",
      header: "Estado",
      render: (item: Invoice) => (
        <Badge className={STATUS_COLORS[item.status]}>{item.status}</Badge>
      ),
    },
    {
      key: "actions",
      header: "Acciones",
      render: (item: Invoice) => (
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
              <h1 className="text-3xl font-bold text-gray-dark">Facturas</h1>
              <p className="mt-1 text-gray-600">Gestiona tus facturas de venta</p>
            </div>
            <Button onClick={() => router.push(ROUTES.INVOICES.CREATE)}>
              <Plus className="mr-2 h-5 w-5" />
              Nueva Factura
            </Button>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Buscar por número o cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input max-w-md flex-1"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as InvoiceStatus | "all")}
              className="form-input w-48"
            >
              <option value="all">Todos los estados</option>
              <option value="draft">Borrador</option>
              <option value="pending">Pendiente</option>
              <option value="paid">Pagada</option>
              <option value="overdue">Vencida</option>
              <option value="cancelled">Cancelada</option>
            </select>
          </div>

          {/* Table */}
          <Table
            columns={columns}
            data={data?.data || []}
            isLoading={isLoading}
            onRowClick={handleView}
            emptyMessage="No se encontraron facturas"
          />
        </main>
      </div>
    </div>
  );
}
