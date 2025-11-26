import { Invoice, CreateInvoiceDTO, InvoiceFilters } from "../models";
import { InvoiceAdapter } from "./adapters";
import { generateId, sleep } from "@/core/utils";
import { PaginatedResponse } from "@/core/types";

/**
 * Repository Pattern para Invoices
 */
export interface IInvoiceRepository {
  getInvoices(filters: InvoiceFilters): Promise<PaginatedResponse<Invoice>>;
  getInvoiceById(id: string): Promise<Invoice>;
  createInvoice(data: CreateInvoiceDTO): Promise<Invoice>;
  updateInvoice(id: string, data: Partial<Invoice>): Promise<Invoice>;
  deleteInvoice(id: string): Promise<void>;
}

/**
 * Implementación del repositorio (Mock Data)
 */
export class InvoiceRepository implements IInvoiceRepository {
  private mockInvoices: Invoice[] = [
    {
      id: "1",
      number: "INV-001",
      clientName: "Empresa ABC S.A.",
      clientEmail: "contacto@empresaabc.com",
      date: "2025-11-01",
      dueDate: "2025-11-30",
      status: "paid",
      items: [
        {
          id: "1",
          description: "Desarrollo de sitio web",
          quantity: 1,
          unitPrice: 5000,
          total: 5000,
        },
      ],
      subtotal: 5000,
      tax: 950,
      total: 5950,
      notes: "Pago completo recibido",
      createdAt: "2025-11-01T10:00:00Z",
      updatedAt: "2025-11-15T14:30:00Z",
    },
    {
      id: "2",
      number: "INV-002",
      clientName: "Tech Solutions Ltd.",
      clientEmail: "billing@techsolutions.com",
      date: "2025-11-10",
      dueDate: "2025-12-10",
      status: "pending",
      items: [
        {
          id: "1",
          description: "Consultoría de software",
          quantity: 40,
          unitPrice: 150,
          total: 6000,
        },
      ],
      subtotal: 6000,
      tax: 1140,
      total: 7140,
      notes: "",
      createdAt: "2025-11-10T09:00:00Z",
      updatedAt: "2025-11-10T09:00:00Z",
    },
    {
      id: "3",
      number: "INV-003",
      clientName: "StartUp XYZ",
      clientEmail: "admin@startupxyz.com",
      date: "2025-10-15",
      dueDate: "2025-11-15",
      status: "overdue",
      items: [
        {
          id: "1",
          description: "Diseño de aplicación móvil",
          quantity: 1,
          unitPrice: 8000,
          total: 8000,
        },
      ],
      subtotal: 8000,
      tax: 1520,
      total: 9520,
      notes: "Contactar para seguimiento de pago",
      createdAt: "2025-10-15T11:00:00Z",
      updatedAt: "2025-11-16T10:00:00Z",
    },
  ];

  async getInvoices(filters: InvoiceFilters): Promise<PaginatedResponse<Invoice>> {
    await sleep(300);

    let filtered = [...this.mockInvoices];

    // Filtro por búsqueda
    if (filters.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(
        (inv) =>
          inv.number.toLowerCase().includes(search) ||
          inv.clientName.toLowerCase().includes(search)
      );
    }

    // Filtro por estado
    if (filters.status) {
      filtered = filtered.filter((inv) => inv.status === filters.status);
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

  async getInvoiceById(id: string): Promise<Invoice> {
    await sleep(300);

    const invoice = this.mockInvoices.find((inv) => inv.id === id);
    if (!invoice) {
      throw new Error("Invoice not found");
    }

    return InvoiceAdapter.toDomain(invoice);
  }

  async createInvoice(data: CreateInvoiceDTO): Promise<Invoice> {
    await sleep(500);

    // Calcular totales
    const items = data.items.map((item) => ({
      id: generateId(),
      ...item,
      total: item.quantity * item.unitPrice,
    }));

    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * (data.tax / 100);
    const total = subtotal + tax;

    const newInvoice: Invoice = {
      id: generateId(),
      number: `INV-${String(this.mockInvoices.length + 1).padStart(3, "0")}`,
      clientName: data.clientName,
      clientEmail: data.clientEmail,
      date: data.date,
      dueDate: data.dueDate,
      status: "draft",
      items,
      subtotal,
      tax,
      total,
      notes: data.notes || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.mockInvoices.push(newInvoice);
    return newInvoice;
  }

  async updateInvoice(id: string, data: Partial<Invoice>): Promise<Invoice> {
    await sleep(500);

    const index = this.mockInvoices.findIndex((inv) => inv.id === id);
    if (index === -1) {
      throw new Error("Invoice not found");
    }

    this.mockInvoices[index] = {
      ...this.mockInvoices[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return this.mockInvoices[index];
  }

  async deleteInvoice(id: string): Promise<void> {
    await sleep(300);

    const index = this.mockInvoices.findIndex((inv) => inv.id === id);
    if (index === -1) {
      throw new Error("Invoice not found");
    }

    this.mockInvoices.splice(index, 1);
  }
}

// Exportar instancia única
export const invoiceRepository = new InvoiceRepository();
