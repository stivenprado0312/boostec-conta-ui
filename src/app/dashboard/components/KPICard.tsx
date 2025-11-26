"use client";

import { FC } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui";
import { formatCurrency } from "@/core/utils";

interface KPICardProps {
  title: string;
  value: number;
  change: number;
  icon: React.ReactNode;
  isCurrency?: boolean;
}

/**
 * Componente KPICard - Muestra un indicador clave de desempeño
 */
export const KPICard: FC<KPICardProps> = ({
  title,
  value,
  change,
  icon,
  isCurrency = true,
}) => {
  const isPositive = change >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <Card className="hover:shadow-lg">
      <CardContent>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="mt-2 text-3xl font-bold text-gray-dark">
              {isCurrency ? formatCurrency(value) : value.toLocaleString()}
            </p>
            <div className="mt-2 flex items-center gap-1">
              <TrendIcon
                className={`h-4 w-4 ${isPositive ? "text-green-600" : "text-red-600"}`}
              />
              <span
                className={`text-sm font-medium ${
                  isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {isPositive ? "+" : ""}
                {change.toFixed(1)}%
              </span>
              <span className="text-sm text-gray-500">vs mes anterior</span>
            </div>
          </div>
          <div className="rounded-lg bg-primary/10 p-3 text-primary">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
};
