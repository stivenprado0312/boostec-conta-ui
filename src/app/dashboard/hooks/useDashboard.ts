"use client";

import { useQuery } from "@tanstack/react-query";
import { dashboardRepository } from "../services/repository";

/**
 * Hook para obtener datos del dashboard
 * Encapsula la lógica de fetching usando React Query
 */
export function useDashboard() {
  const {
    data: dashboardData,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["dashboard"],
    queryFn: () => dashboardRepository.getDashboardData(),
  });

  return {
    dashboardData,
    isLoading,
    error,
    refetch,
  };
}
