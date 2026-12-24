
import apiClient from "@/lib/axios/client";
import { API_ENDPOINTS } from "@/config/api-endpoints";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { getLoginTenantId } from "@/features/departments/view-models/use-token-tenant-id";
import {
  normalizeCreateResponse,
  normalizeRolesResponse,
  normalizeUsersResponse,
  normalizeVerifyUserResponse,
} from "../models/user.model";

// Works whether your axios interceptor returns the full response or already returns response.data
const unwrap = (res) => (res && typeof res === "object" && "data" in res && "status" in res ? res.data : res);

function failWith(data, message) {
  const error = new Error(message);
  error.response = { status: 400, data };
  throw error;
}

// The bearer token is attached by lib/axios/interceptors.js
// The API scopes every list to the logged-in tenant.

export const userService = {
  async list() {
    const data = unwrap(await apiClient.get(API_ENDPOINTS.USERS.LIST));
    return normalizeUsersResponse(data);
  },

  async listRoles() {
    const data = unwrap(await apiClient.get(API_ENDPOINTS.USER_ROLES.TENANT_LIST));
    return normalizeRolesResponse(data);
  },

  // Body: { tenant_id, user_role }
  async createRole({ name, tenantId }) {
    const numericTenant = Number(tenantId);
    const data = unwrap(
      await apiClient.post(API_ENDPOINTS.USER_ROLES.CREATE, {
        tenant_id: Number.isFinite(numericTenant) ? numericTenant : tenantId,
        user_role: name,
      })
    );
    if (data && typeof data === "object" && data.error) {
      failWith(data, String(data.error));
    }
    return data;
  },

  async createWithDepartment({ user, user_dept }) {
    const data = unwrap(
      await apiClient.post(API_ENDPOINTS.USERS.CREATE_WITH_DEPT, { user, user_dept })
    );
    if (data && typeof data === "object" && data.error) {
      failWith(data, String(data.error));
    }
    return normalizeCreateResponse(data);
  },

  async verify({ employeeId }) {
    const payload = {
      employee_id: String(employeeId ?? "").trim(),
    };

    const token =
      useAuthStore.getState().token ||
      (typeof window !== "undefined" ? localStorage.getItem("token") : null);

    try {
      const data = unwrap(
        await apiClient.patch(API_ENDPOINTS.USERS.VERIFY, payload, {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        })
      );
      if (data && typeof data === "object" && data.error && !/already/i.test(String(data.error))) {
        failWith(data, String(data.error));
      }
      return normalizeVerifyUserResponse(data);
    } catch (error) {
      const msg = getErrorMessage(error, "");
      if (/already\s*verif/i.test(msg)) {
        return normalizeVerifyUserResponse(msg);
      }
      throw error;
    }
  },
};

export const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
  const d = error?.response?.data;
  return (
    (typeof d === "string" ? d : null) ||
    d?.message ||
    d?.error ||
    d?.detail ||
    error?.message ||
    fallback
  );
};