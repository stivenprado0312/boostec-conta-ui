/**
 * Constantes globales de la aplicación
 */

// Rutas de navegación
export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  INVOICES: {
    LIST: "/invoices",
    CREATE: "/invoices/create",
    DETAIL: (id: string) => `/invoices/${id}`,
  },
  EXPENSES: {
    LIST: "/expenses",
    CREATE: "/expenses/create",
    DETAIL: (id: string) => `/expenses/${id}`,
  },
  // Preparado para extensión futura:
  // ACCOUNTING: "/accounting",
  // PAYROLL: "/payroll",
  // BANKING: "/banking",
  // REPORTS: "/reports",
} as const;

// Estados de facturas
export const INVOICE_STATUS = {
  DRAFT: "draft",
  PENDING: "pending",
  PAID: "paid",
  OVERDUE: "overdue",
  CANCELLED: "cancelled",
} as const;

// Estados de gastos
export const EXPENSE_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  PAID: "paid",
} as const;

// Categorías de gastos
export const EXPENSE_CATEGORIES = [
  "Oficina",
  "Transporte",
  "Servicios",
  "Marketing",
  "Personal",
  "Tecnología",
  "Otros",
] as const;

// Métodos de pago
export const PAYMENT_METHODS = [
  "Efectivo",
  "Transferencia",
  "Tarjeta de crédito",
  "Tarjeta de débito",
  "Cheque",
] as const;

// Colores para estados
export const STATUS_COLORS = {
  draft: "bg-gray-100 text-gray-700",
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
  approved: "bg-green-100 text-green-700",
  overdue: "bg-red-100 text-red-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-100 text-gray-700",
} as const;

// Mensajes de error comunes
export const ERROR_MESSAGES = {
  NETWORK: "Error de conexión. Por favor, intenta nuevamente.",
  NOT_FOUND: "El recurso solicitado no fue encontrado.",
  UNAUTHORIZED: "No tienes permisos para realizar esta acción.",
  VALIDATION: "Por favor, verifica los datos ingresados.",
  GENERIC: "Ha ocurrido un error. Por favor, intenta nuevamente.",
} as const;

// Mensajes de éxito
export const SUCCESS_MESSAGES = {
  CREATED: "Registro creado exitosamente.",
  UPDATED: "Registro actualizado exitosamente.",
  DELETED: "Registro eliminado exitosamente.",
} as const;
