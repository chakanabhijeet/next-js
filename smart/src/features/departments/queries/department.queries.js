/*
 * Path: src/features/departments/queries/department.queries.js
 *
 * Everything TanStack Query needs for the department list.
 * Every screen that needs departments uses departmentListQuery(), so they
 * all share ONE saved list per tenant (no repeated requests).
 */

import { useAuthStore } from "@/features/auth/store/auth.store";

import { departmentService } from "../services/department.service";
import { normalizeDepartmentList } from "../models/department.model";

export const DEPARTMENTS_QUERY_KEY = ["departments"];

export const departmentKeys = {
  all: DEPARTMENTS_QUERY_KEY,
  list: (tenantId) => [...DEPARTMENTS_QUERY_KEY, "list", String(tenantId)],
};

const hasTenant = (tenantId) =>
  tenantId !== undefined && tenantId !== null && tenantId !== "";

// Raw API answer -> clean list
const selectDepartments = (raw) => normalizeDepartmentList(raw);

// Do not retry when the problem is the login or the permission
const shouldRetry = (failureCount, error) => {
  const status = error?.response?.status;

  if (status === 400 || status === 401 || status === 403 || status === 404) {
    return false;
  }

  return failureCount < 2;
};

export function departmentListQuery(tenantId, { token } = {}) {
  // Token comes from the caller (so the query reacts to login / logout);
  // reading the store here is only a safety net.
  const activeToken = token ?? useAuthStore.getState().token;

  return {
    // The token is NOT in the key: logging out clears the cache anyway
    // through the "enabled" check below.
    queryKey: departmentKeys.list(tenantId),
    queryFn: ({ signal }) =>
      departmentService.listDepartments(tenantId, { signal }),
    select: selectDepartments,
    enabled: hasTenant(tenantId) && Boolean(activeToken),
    staleTime: 5 * 60 * 1000,
    retry: shouldRetry,
  };
}