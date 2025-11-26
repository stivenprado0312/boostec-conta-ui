"use client";

import { FC } from "react";
import { Card, CardHeader, CardContent, Badge } from "@/components/ui";
import { RecentActivity } from "../models";
import { formatCurrency, formatDate } from "@/core/utils";
import { FileText, Receipt, CreditCard } from "lucide-react";

interface RecentActivityListProps {
  activities: RecentActivity[];
}

/**
 * Componente RecentActivityList - Lista de actividades recientes
 */
export const RecentActivityList: FC<RecentActivityListProps> = ({ activities }) => {
  const getIcon = (type: RecentActivity["type"]) => {
    switch (type) {
      case "invoice":
        return <FileText className="h-5 w-5 text-blue-600" />;
      case "expense":
        return <Receipt className="h-5 w-5 text-red-600" />;
      case "payment":
        return <CreditCard className="h-5 w-5 text-green-600" />;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "paid":
      case "completed":
      case "approved":
        return "success";
      case "pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Card>
      <CardHeader title="Actividad Reciente" subtitle="Últimas transacciones registradas" />
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gray-100 p-2">{getIcon(activity.type)}</div>
                <div>
                  <p className="font-medium text-gray-dark">{activity.description}</p>
                  <p className="text-sm text-gray-500">{formatDate(activity.date)}</p>
                </div>
              </div>
              <div className="text-right">
                <p
                  className={`font-semibold ${
                    activity.amount >= 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {formatCurrency(Math.abs(activity.amount))}
                </p>
                <Badge variant={getStatusVariant(activity.status)} className="mt-1">
                  {activity.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
