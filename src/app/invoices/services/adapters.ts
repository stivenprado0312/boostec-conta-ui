import { Invoice } from "../models";

/**
 * Adapter para normalizar respuestas de API de Invoices
 */
export class InvoiceAdapter {
  static toDomain(apiResponse: any): Invoice {
    return {
      id: apiResponse.id || "",
      number: apiResponse.number || "",
      clientName: apiResponse.clientName || apiResponse.client_name || "",
      clientEmail: apiResponse.clientEmail || apiResponse.client_email || "",
      date: apiResponse.date || "",
      dueDate: apiResponse.dueDate || apiResponse.due_date || "",
      status: apiResponse.status || "draft",
      items: apiResponse.items || [],
      subtotal: apiResponse.subtotal || 0,
      tax: apiResponse.tax || 0,
      total: apiResponse.total || 0,
      notes: apiResponse.notes || "",
      createdAt: apiResponse.createdAt || apiResponse.created_at || "",
      updatedAt: apiResponse.updatedAt || apiResponse.updated_at || "",
    };
  }

  static toAPI(invoice: Partial<Invoice>): any {
    return {
      client_name: invoice.clientName,
      client_email: invoice.clientEmail,
      date: invoice.date,
      due_date: invoice.dueDate,
      status: invoice.status,
      items: invoice.items,
      subtotal: invoice.subtotal,
      tax: invoice.tax,
      total: invoice.total,
      notes: invoice.notes,
    };
  }
}
