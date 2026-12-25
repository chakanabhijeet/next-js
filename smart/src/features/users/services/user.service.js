import apiClient from "@/lib/axios/client";
import { API_ENDPOINTS } from "@/config/api-endpoints";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { getApiErrorMessage } from "@/lib/api-error";
import {
  normalizeCreateResponse,
  normalizeRolesResponse,
  normalizeUsersResponse,
  normalizeVerifyUserResponse,
} from "../models/user.model";

// Works whether an axios interceptor returns the full response or already returns response.data
const unwrap = (res) =>
  res && typeof res === "object" && "data" in res && "status" in res ? res.data : res;

const getStatus = (res) =>
  res && typeof res === "object" && "status" in res && typeof res.status === "number"
    ? res.status
    : 400;

function failWith(res, data, message) {
  const error = new Error(message);
  error.response = { status: getStatus(res), data };
  throw error;
}

function assertNoPayloadError(res, data, fallback) {
  if (!data || Array.isArray(data) || typeof data !== "object") return;

  if (data.error) {
    failWith(res, data, String(data.error));
  }

  if (data.success === false || data.sucess === false) {
    failWith(res, data, String(data.message || fallback));
  }
}

// The bearer token is attached by lib/axios/client.js
// The API scopes every list to the logged-in tenant.

export const userService = {
  async list() {
    const res = await apiClient.get(API_ENDPOINTS.USERS.LIST);
    const data = unwrap(res);
    assertNoPayloadError(res, data, "Unable to load users.");
    return normalizeUsersResponse(data);
  },

  async listRoles() {
    const res = await apiClient.get(API_ENDPOINTS.USER_ROLES.TENANT_LIST);
    const data = unwrap(res);
    assertNoPayloadError(res, data, "Unable to load roles.");
    return normalizeRolesResponse(data);
  },

  // Body: { tenant_id, user_role }
  async createRole({ name, tenantId }) {
    const numericTenant = Number(tenantId);
    const res = await apiClient.post(API_ENDPOINTS.USER_ROLES.CREATE, {
      tenant_id: Number.isFinite(numericTenant) ? numericTenant : tenantId,
      user_role: name,
    });
    const data = unwrap(res);
    assertNoPayloadError(res, data, "Unable to create role.");
    return data;
  },

  async createWithDepartment({ user, user_dept }) {
    const res = await apiClient.post(API_ENDPOINTS.USERS.CREATE_WITH_DEPT, {
      user,
      user_dept,
    });
    const data = unwrap(res);
    assertNoPayloadError(res, data, "Unable to create user.");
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
      const res = await apiClient.patch(API_ENDPOINTS.USERS.VERIFY, payload, {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      const data = unwrap(res);
      if (
        data &&
        typeof data === "object" &&
        data.error &&
        !/already/i.test(String(data.error))
      ) {
        failWith(res, data, String(data.error));
      }
      if (data && typeof data === "object" && (data.success === false || data.sucess === false)) {
        failWith(res, data, String(data.message || "Unable to verify user."));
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

export const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") =>
  getApiErrorMessage(error, fallback);
