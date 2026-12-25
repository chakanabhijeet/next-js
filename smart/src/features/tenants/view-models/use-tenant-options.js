
"use client";

import { useQuery } from "@tanstack/react-query";

import { useAuthStore } from "@/features/auth/store/auth.store";
import { tenantListQuery } from "../queries/tenant.queries";
import { getApiErrorMessage, isAccessDeniedError } from "@/lib/api-error";

/*
 * Tenants for dropdowns on other screens (roles, employees, ...).
 * It uses the SAME saved list as the Tenants page (tenantListQuery),
 * so if you have already opened that page the dropdown fills instantly
 * with no extra request.
 */
export function useTenantOptions() {
  const token = useAuthStore((state) => state.token);
  const query = useQuery(tenantListQuery("asc", { token }));

  return {
    tenants: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    isAccessDenied: query.isError && isAccessDeniedError(query.error),
    errorMessage: query.isError
      ? getApiErrorMessage(query.error, "Unable to load tenants.")
      : "",
    retry: () => query.refetch(),
  };
}