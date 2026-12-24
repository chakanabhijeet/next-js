"use client";

/*
 * Path: src/features/departments/view-models/use-token-tenant-id.js
 *
 * Reads the tenant id of the logged-in user from the login (JWT) token.
 *
 *   const tenantId = useTokenTenantId();   // "2", or "" when the token has none
 *
 * The token can name the tenant in different ways, so these are tried in order:
 *   tenant_id, tenantId, tid, tenant.id, tenant (when it is a number or text)
 * If your backend uses another name, add it to TENANT_KEYS below.
 */

import { useMemo } from "react";

import { useAuthStore } from "@/features/auth/store/auth.store";
import { decodeJwtPayload } from "@/lib/jwt";

const TENANT_KEYS = ["tenant_id", "tenantId", "tid"];

function pickTenantIdFromObject(obj) {
  if (!obj || typeof obj !== "object") return "";

  for (const key of TENANT_KEYS) {
    const value = obj[key];

    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return String(value).trim();
    }
  }

  const tenant = obj.tenant;

  if (tenant && typeof tenant === "object" && tenant.id != null) {
    return String(tenant.id).trim();
  }

  if (typeof tenant === "number" || typeof tenant === "string") {
    return String(tenant).trim();
  }

  return "";
}

export function getTenantIdFromToken(token) {
  if (!token) return "";

  let payload = null;

  try {
    payload = decodeJwtPayload(token);
  } catch {
    return "";
  }

  return pickTenantIdFromObject(payload);
}

export function getLoginTenantId() {
  const { token, user } = useAuthStore.getState();
  return getTenantIdFromToken(token) || pickTenantIdFromObject(user);
}

export function useTokenTenantId() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  return useMemo(
    () => getTenantIdFromToken(token) || pickTenantIdFromObject(user),
    [token, user]
  );
}