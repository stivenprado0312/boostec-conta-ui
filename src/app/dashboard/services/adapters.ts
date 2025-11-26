import { DashboardData } from "../models";

/**
 * Adapter para normalizar la respuesta de API del dashboard
 */
export class DashboardAdapter {
  static toDomain(apiResponse: any): DashboardData {
    return {
      kpis: {
        income: apiResponse.kpis?.income || 0,
        expenses: apiResponse.kpis?.expenses || 0,
        balance: apiResponse.kpis?.balance || 0,
        cashFlow: apiResponse.kpis?.cashFlow || 0,
        incomeChange: apiResponse.kpis?.incomeChange || 0,
        expensesChange: apiResponse.kpis?.expensesChange || 0,
        balanceChange: apiResponse.kpis?.balanceChange || 0,
        cashFlowChange: apiResponse.kpis?.cashFlowChange || 0,
      },
      incomeChart: apiResponse.incomeChart || [],
      expensesChart: apiResponse.expensesChart || [],
      recentActivities: apiResponse.recentActivities || [],
    };
  }
}
