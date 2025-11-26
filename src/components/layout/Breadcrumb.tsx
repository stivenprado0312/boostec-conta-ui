"use client";

import { FC } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * Genera breadcrumbs automáticamente basado en la ruta actual
 */
const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  const paths = pathname.split("/").filter(Boolean);
  const breadcrumbs: BreadcrumbItem[] = [{ label: "Inicio", href: "/" }];

  let currentPath = "";
  paths.forEach((path, index) => {
    currentPath += `/${path}`;
    const isLast = index === paths.length - 1;

    // Capitalizar y formatear el nombre
    let label = path.charAt(0).toUpperCase() + path.slice(1);

    // Reemplazar guiones con espacios
    label = label.replace(/-/g, " ");

    // Si es un ID (número o UUID), mostrarlo como "Detalle"
    if (/^[0-9]+$/.test(path) || path.length > 20) {
      label = "Detalle";
    }

    // Mapeo de rutas especiales
    const labelMap: Record<string, string> = {
      dashboard: "Panel",
      invoices: "Facturas",
      expenses: "Gastos",
      create: "Crear",
    };

    label = labelMap[path.toLowerCase()] || label;

    breadcrumbs.push({
      label,
      href: isLast ? undefined : currentPath,
    });
  });

  return breadcrumbs;
};

/**
 * Componente Breadcrumb - Navegación contextual
 */
export const Breadcrumb: FC = () => {
  const pathname = usePathname();

  if (!pathname || pathname === "/") return null;

  const breadcrumbs = generateBreadcrumbs(pathname);

  return (
    <nav className="mb-6 flex items-center space-x-2 text-sm text-gray-600">
      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;

        return (
          <div key={index} className="flex items-center">
            {index > 0 && <ChevronRight className="mx-2 h-4 w-4 text-gray-400" />}

            {item.href ? (
              <Link
                href={item.href}
                className="flex items-center gap-1 transition-colors hover:text-primary"
              >
                {index === 0 && <Home className="h-4 w-4" />}
                <span>{item.label}</span>
              </Link>
            ) : (
              <span className="font-medium text-gray-dark">{item.label}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
};
