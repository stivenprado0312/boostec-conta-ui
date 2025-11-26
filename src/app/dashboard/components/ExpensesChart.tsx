"use client";

import { FC } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardHeader, CardContent } from "@/components/ui";
import { ChartDataPoint } from "../models";
import { formatCurrency } from "@/core/utils";

interface ExpensesChartProps {
  data: ChartDataPoint[];
}

/**
 * Componente ExpensesChart - Gráfico de gastos
 */
export const ExpensesChart: FC<ExpensesChartProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader
        title="Gastos Mensuales"
        subtitle="Evolución de gastos en los últimos 6 meses"
      />
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#6c757d" />
            <YAxis stroke="#6c757d" tickFormatter={(value) => `$${value / 1000}k`} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
              }}
              formatter={(value: number) => [formatCurrency(value), "Gastos"]}
            />
            <Bar dataKey="value" fill="#DC3545" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
