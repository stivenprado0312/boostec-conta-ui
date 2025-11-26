"use client";

import { FC, ReactNode } from "react";
import { cn } from "@/core/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

/**
 * Componente Card - Contenedor estilo Xero para mostrar información
 */
export const Card: FC<CardProps> = ({ children, className, hoverable = false, onClick }) => {
  return (
    <div
      className={cn(
        "rounded-lg bg-white p-6 shadow-card transition-all",
        hoverable && "cursor-pointer hover:shadow-hover",
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export const CardHeader: FC<CardHeaderProps> = ({ title, subtitle, action }) => {
  return (
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-dark">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

export const CardContent: FC<{ children: ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return <div className={cn("text-gray-700", className)}>{children}</div>;
};
