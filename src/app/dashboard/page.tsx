"use client";

import { Sidebar, Navbar, Breadcrumb } from "@/components/layout";
import { useDashboard } from "./hooks/useDashboard";
import { KPICard } from "./components/KPICard";
import { IncomeChart } from "./components/IncomeChart";
import { ExpensesChart } from "./components/ExpensesChart";
import { RecentActivityList } from "./components/RecentActivityList";
import { PageLoader } from "@/components/ui";
import { DollarSign, TrendingDown, Wallet, Activity } from "lucide-react";

/**
 * Página principal del Dashboard
 */
export default function DashboardPage() {
  const { dashboardData, isLoading, error } = useDashboard();

  if (isLoading) {
    return <PageLoader />;
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-red-600">Error al cargar el dashboard</p>
      </div>
    );
  }

  const kpis = dashboardData?.kpis;

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <Navbar />
        <main className="mt-16 p-6">
          <Breadcrumb />

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-dark">Dashboard</h1>
            <p className="mt-1 text-gray-600">Resumen de tu actividad financiera</p>
          </div>

          {/* KPIs */}
          <div className="mb-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <KPICard
              title="Ingresos"
              value={kpis?.income || 0}
              change={kpis?.incomeChange || 0}
              icon={<DollarSign className="h-6 w-6" />}
            />
            <KPICard
              title="Gastos"
              value={kpis?.expenses || 0}
              change={kpis?.expensesChange || 0}
              icon={<TrendingDown className="h-6 w-6" />}
            />
            <KPICard
              title="Balance"
              value={kpis?.balance || 0}
              change={kpis?.balanceChange || 0}
              icon={<Wallet className="h-6 w-6" />}
            />
            <KPICard
              title="Flujo de Caja"
              value={kpis?.cashFlow || 0}
              change={kpis?.cashFlowChange || 0}
              icon={<Activity className="h-6 w-6" />}
            />
          </div>

          {/* Charts */}
          <div className="mb-6 grid gap-6 lg:grid-cols-2">
            <IncomeChart data={dashboardData?.incomeChart || []} />
            <ExpensesChart data={dashboardData?.expensesChart || []} />
          </div>

          {/* Recent Activity */}
          <RecentActivityList activities={dashboardData?.recentActivities || []} />
        </main>
      </div>
    </div>
  );
}
