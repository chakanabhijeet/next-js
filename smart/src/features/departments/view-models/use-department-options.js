"use client";

/*
 * Path: src/features/departments/view-models/use-department-options.js
 *
 * Departments of ONE tenant, ready for dropdowns.
 *
 *   const { options, isLoading, isError, errorMessage, retry } =
 *     useDepartmentOptions();            // tenant comes from the login token
 *     useDepartmentOptions(5);           // or a tenant you choose yourself
 *
 *   options = [{ value: "2", label: "All", name: "all", id: 2, isAll: true }, ...]
 *
 * With no argument, the tenant id is read from the logged-in user's JWT token.
 * Nothing is requested until a tenant is known and the user is logged in.
 */

import { useQuery } from "@tanstack/react-query";

import { useAuthStore } from "@/features/auth/store/auth.store";
import { isAccessDeniedError } from "@/lib/api-error";

import { departmentListQuery } from "../queries/department.queries";
import { getDepartmentErrorMessage } from "../services/department.service";
import { useTokenTenantId } from "./use-token-tenant-id";

export function useDepartmentOptions(tenantIdOverride) {
  const token = useAuthStore((state) => state.token);
  const tokenTenantId = useTokenTenantId();

  // An id passed in wins; otherwise use the one inside the login token
  const hasOverride =
    tenantIdOverride !== undefined &&
    tenantIdOverride !== null &&
    tenantIdOverride !== "";

  const tenantId = hasOverride ? tenantIdOverride : tokenTenantId;

  const hasTenant =
    tenantId !== undefined && tenantId !== null && tenantId !== "";

  const query = useQuery(departmentListQuery(tenantId, { token }));

  const departments = query.data ?? [];

  const options = departments.map((department) => ({
    value: String(department.id),
    label: department.label,
    name: department.name,
    id: department.id,
    isAll: department.isAll,
  }));

  return {
    tenantId,
    departments,
    options,

    // true while the very first request is running
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isAccessDenied: query.isError && isAccessDeniedError(query.error),
    errorMessage: query.isError
      ? getDepartmentErrorMessage(
          query.error,
          "Unable to load departments."
        )
      : "",

    // Nothing to load yet: no tenant chosen, or not logged in
    needsTenant: !hasTenant,
    needsLogin: !token,
    isEmpty:
      hasTenant && Boolean(token) && query.isSuccess && departments.length === 0,

    retry: () => query.refetch(),
  };
}