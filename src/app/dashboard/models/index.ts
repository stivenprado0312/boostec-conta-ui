/**
 * Modelos de dominio para Dashboard
 */

export interface DashboardKPIs {
  income: number;
  expenses: number;
  balance: number;
  cashFlow: number;
  incomeChange: number; // Porcentaje de cambio vs período anterior
  expensesChange: number;
  balanceChange: number;
  cashFlowChange: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  date?: string;
}

export interface RecentActivity {
  id: string;
  type: "invoice" | "expense" | "payment";
  description: string;
  amount: number;
  date: string;
  status: string;
}

export interface DashboardData {
  kpis: DashboardKPIs;
  incomeChart: ChartDataPoint[];
  expensesChart: ChartDataPoint[];
  recentActivities: RecentActivity[];
}
