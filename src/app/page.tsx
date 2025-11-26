"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ROUTES } from "@/core/constants";
import { PageLoader } from "@/components/ui";

/**
 * Página principal - Redirige al dashboard
 */
export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.push(ROUTES.DASHBOARD);
  }, [router]);

  return <PageLoader />;
}
