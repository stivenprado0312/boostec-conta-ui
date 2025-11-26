/**
 * Modelos de dominio para Invoices (Facturas)
 */

export type InvoiceStatus = "draft" | "pending" | "paid" | "overdue" | "cancelled";

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  number: string;
  clientName: string;
  clientEmail: string;
  date: string;
  dueDate: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInvoiceDTO {
  clientName: string;
  clientEmail: string;
  date: string;
  dueDate: string;
  items: Omit<InvoiceItem, "id" | "total">[];
  tax: number;
  notes?: string;
}

export interface InvoiceFilters {
  search?: string;
  status?: InvoiceStatus;
  page?: number;
  pageSize?: number;
}
