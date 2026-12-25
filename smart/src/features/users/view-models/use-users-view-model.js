

"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useTokenTenantId } from "@/features/departments/view-models/use-token-tenant-id";
import { useDepartmentOptions } from "@/features/departments/view-models/use-department-options";
import { isAccessDeniedError } from "@/lib/api-error";
import { useRolesQuery, useUsersQuery } from "../queries/user.queries";
import { useUsersStore } from "../store/users.store";

const emptySubscribe = () => () => {};

export function useUsersViewModel() {
  const usersQuery = useUsersQuery();
  const rolesQuery = useRolesQuery();
  const tokenTenantId = useTokenTenantId();
  const { search, filter, sort, sessionUsers, verifiedEmployeeIds, resetPopups } =
    useUsersStore();

  useEffect(() => () => resetPopups(), [resetPopups]);

  // wait for the browser before using persisted users (avoids hydration mismatch)
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const parsedTokenTenantId = tokenTenantId
    ? Number.isFinite(Number(tokenTenantId))
      ? Number(tokenTenantId)
      : tokenTenantId
    : undefined;

  // The logged-in account's tenant, taken from its rows or login token.
  const tenantId =
    rolesQuery.data?.find((r) => r.tenantId != null)?.tenantId ??
    usersQuery.data?.find((u) => u.tenantId != null)?.tenantId ??
    parsedTokenTenantId;

  const { departments } = useDepartmentOptions(tenantId);

  const verifiedSet = useMemo(
    () => new Set(mounted ? verifiedEmployeeIds : []),
    [mounted, verifiedEmployeeIds]
  );

  const users = useMemo(() => {
    // 1. rows from the API (the token already scopes them to this login)
    const server = (usersQuery.data ?? []).map((u) => ({ ...u, tenantId: u.tenantId ?? tenantId }));
    const sameTenant = server.filter(
      (u) => tenantId === undefined || u.tenantId == null || Number(u.tenantId) === Number(tenantId)
    );

    // 2. users created from this browser, only for the SAME tenant
    const local =
      mounted && tenantId !== undefined
        ? sessionUsers.filter((u) => u.tenantId == null || Number(u.tenantId) === Number(tenantId))
        : [];
    const extra = local.filter(
      (l) => !sameTenant.some((s) => s.employeeId && s.employeeId === l.employeeId)
    );

    return [...sameTenant, ...extra].map((u) => ({
      ...u,
      isVerified:
        u.isVerified !== undefined
          ? u.isVerified
          : u.employeeId
          ? verifiedSet.has(u.employeeId)
          : undefined,
    }));
  }, [usersQuery.data, sessionUsers, mounted, tenantId, verifiedSet]);

  const roleNameById = useMemo(() => {
    const map = new Map();
    (rolesQuery.data ?? []).forEach((r) => map.set(r.id, r.name));
    return map;
  }, [rolesQuery.data]);

  const deptNameById = useMemo(() => {
    const map = new Map();
    (departments ?? []).forEach((d) => map.set(Number(d.id), d.label || d.name));
    return map;
  }, [departments]);

  // Columns that only make sense when the response actually has the data.
  const has = useMemo(
    () => ({
      employeeId: users.some((u) => Boolean(u.employeeId)),
      email: users.some((u) => Boolean(u.email)),
      phone: users.some((u) => Boolean(u.phone)),
      status: users.some((u) => u.isActive !== undefined),
      verification: users.some((u) => u.isVerified !== undefined),
    }),
    [users]
  );

  const stats = useMemo(
    () => ({
      total: users.length,
      verified: users.filter((u) => u.isVerified === true).length,
      unverified: users.filter((u) => u.isVerified === false).length,
    }),
    [users]
  );

  const visibleUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users
      .filter((u) => {
        if (filter === "verified" && u.isVerified !== true) return false;
        if (filter === "unverified" && u.isVerified !== false) return false;
        if (!q) return true;
        return [u.id, u.userName, u.employeeId, u.roleName, u.email, u.phone].some((v) =>
          String(v ?? "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const diff = new Date(a.createdAt ?? 0) - new Date(b.createdAt ?? 0);
        return sort === "oldest" ? diff : -diff;
      });
  }, [users, search, filter, sort]);

  return {
    visibleUsers,
    has,
    stats,
    roleNameById,
    deptNameById,
    tenantId,
    isLoading: usersQuery.isLoading || rolesQuery.isLoading,
    isRefreshing: usersQuery.isFetching || rolesQuery.isFetching,
    error: usersQuery.error,
    rolesError: rolesQuery.error,
    isAccessDenied:
      usersQuery.isError && isAccessDeniedError(usersQuery.error),
    refresh: () => {
      usersQuery.refetch();
      rolesQuery.refetch();
    },
  };
}