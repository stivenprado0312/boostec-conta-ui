"use client";

import { FC } from "react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  text?: string;
}

/**
 * Componente Loader - Indicador de carga
 */
export const Loader: FC<LoaderProps> = ({ size = "md", text = "Cargando..." }) => {
  const sizes = {
    sm: "h-6 w-6 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <div
        className={`${sizes[size]} animate-spin rounded-full border-gray-200 border-t-primary`}
      ></div>
      {text && <span className="text-sm text-gray-600">{text}</span>}
    </div>
  );
};

/**
 * Full page loader
 */
export const PageLoader: FC = () => {
  return (
    <div className="flex h-screen items-center justify-center">
      <Loader size="lg" text="Cargando contenido..." />
    </div>
  );
};
