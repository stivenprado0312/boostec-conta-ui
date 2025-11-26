/**
 * Configuración global de la aplicación
 */
export const config = {
  app: {
    name: "Boostec Conta",
    version: "1.0.0",
    description: "Plataforma de gestión contable",
  },
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3030/api",
    timeout: 30000,
  },
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [10, 25, 50, 100],
  },
  currency: {
    default: "USD",
    symbol: "$",
    locale: "en-US",
  },
  dateFormat: {
    display: "dd/MM/yyyy",
    api: "yyyy-MM-dd",
  },
} as const;
