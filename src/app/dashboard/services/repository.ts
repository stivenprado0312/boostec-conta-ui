import { DashboardData } from "../models";
import { DashboardAdapter } from "./adapters";

/**
 * Repository Pattern para acceso a datos del Dashboard
 * Abstrae la fuente de datos (API, localStorage, mock, etc.)
 */
export interface IDashboardRepository {
  getDashboardData(): Promise<DashboardData>;
}

/**
 * Implementación del repositorio usando API
 */
export class DashboardRepository implements IDashboardRepository {
  async getDashboardData(): Promise<DashboardData> {
    // Por ahora retornamos datos mock
    // En producción, esto llamaría a: apiClient.get('/dashboard')
    
    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500));

    const mockData = {
      kpis: {
        income: 125000,
        expenses: 78500,
        balance: 46500,
        cashFlow: 15300,
        incomeChange: 12.5,
        expensesChange: -5.2,
        balanceChange: 8.7,
        cashFlowChange: 22.4,
      },
      incomeChart: [
        { name: "Ene", value: 18000, date: "2025-01" },
        { name: "Feb", value: 22000, date: "2025-02" },
        { name: "Mar", value: 19500, date: "2025-03" },
        { name: "Abr", value: 24000, date: "2025-04" },
        { name: "May", value: 21500, date: "2025-05" },
        { name: "Jun", value: 20000, date: "2025-06" },
      ],
      expensesChart: [
        { name: "Ene", value: 12000, date: "2025-01" },
        { name: "Feb", value: 13500, date: "2025-02" },
        { name: "Mar", value: 11800, date: "2025-03" },
        { name: "Abr", value: 14200, date: "2025-04" },
        { name: "May", value: 13000, date: "2025-05" },
        { name: "Jun", value: 14000, date: "2025-06" },
      ],
      recentActivities: [
        {
          id: "1",
          type: "invoice" as const,
          description: "Factura #1234 - Cliente ABC",
          amount: 5000,
          date: "2025-11-20",
          status: "paid",
        },
        {
          id: "2",
          type: "expense" as const,
          description: "Compra de equipos",
          amount: -2500,
          date: "2025-11-19",
          status: "approved",
        },
        {
          id: "3",
          type: "payment" as const,
          description: "Pago a proveedor XYZ",
          amount: -3200,
          date: "2025-11-18",
          status: "completed",
        },
      ],
    };

    return DashboardAdapter.toDomain(mockData);
  }
}

// Exportar instancia única del repositorio
export const dashboardRepository = new DashboardRepository();
