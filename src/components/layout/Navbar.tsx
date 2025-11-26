"use client";

import { FC } from "react";
import { Bell, User } from "lucide-react";

/**
 * Componente Navbar - Barra superior estilo Xero
 */
export const Navbar: FC = () => {
  return (
    <header className="fixed right-0 top-0 z-20 h-16 border-b border-gray-200 bg-white lg:left-64">
      <div className="flex h-full items-center justify-between px-6">
        {/* Search or breadcrumbs could go here */}
        <div className="flex-1">
          {/* Espacio reservado para breadcrumbs o búsqueda */}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          {/* User menu */}
          <button className="flex items-center gap-2 rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-medium text-white">
              U
            </div>
            <span className="hidden text-sm font-medium md:block">Usuario</span>
          </button>
        </div>
      </div>
    </header>
  );
};
