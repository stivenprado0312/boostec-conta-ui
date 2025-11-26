"use client";

import { FC, ReactNode } from "react";

interface TableColumn<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
}

interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  onRowClick?: (item: T) => void;
  isLoading?: boolean;
  emptyMessage?: string;
}

/**
 * Componente Table - Tabla de datos estilo Xero
 */
export function Table<T extends Record<string, any>>({
  columns,
  data,
  onRowClick,
  isLoading = false,
  emptyMessage = "No hay datos disponibles",
}: TableProps<T>) {
  if (isLoading) {
    return (
      <div className="table-container">
        <div className="flex h-64 items-center justify-center">
          <Loader />
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="table-container">
        <div className="flex h-64 items-center justify-center text-gray-500">
          <p>{emptyMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              onClick={() => onRowClick?.(item)}
              className={onRowClick ? "cursor-pointer" : ""}
            >
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(item) : item[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Loader component usado por la tabla
const Loader: FC = () => (
  <div className="flex items-center gap-2">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-primary"></div>
    <span className="text-sm text-gray-600">Cargando...</span>
  </div>
);
