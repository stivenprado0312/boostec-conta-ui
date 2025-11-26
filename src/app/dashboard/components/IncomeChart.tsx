"use client";

import { FC } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardHeader, CardContent } from "@/components/ui";
import { ChartDataPoint } from "../models";
import { formatCurrency } from "@/core/utils";

interface IncomeChartProps {
  data: ChartDataPoint[];
}

/**
 * Componente IncomeChart - Gráfico de ingresos
 */
export const IncomeChart: FC<IncomeChartProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader title="Ingresos Mensuales" subtitle="Evolución de ingresos en los últimos 6 meses" />
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#6c757d" />
            <YAxis stroke="#6c757d" tickFormatter={(value) => `$${value / 1000}k`} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
              }}
              formatter={(value: number) => [formatCurrency(value), "Ingresos"]}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#0D6EFD"
              strokeWidth={3}
              dot={{ fill: "#0D6EFD", r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
