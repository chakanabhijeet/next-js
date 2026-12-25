import axios from "axios";

import { API_ENDPOINTS } from "@/config/api-endpoints";
import { useAuthStore } from "@/features/auth/store/auth.store";

import { buildListDepartmentsPayload } from "../models/department.model";

/*
 * Path: src/features/departments/services/department.service.js
 *
 * Department API calls only (no UI).
 *
 * This API lives on api.abhijeetplastics.co.in, so it uses plain axios with the
 * full URL (same as the password service) and not the shared apiClient.
 *
 * The logged-in user's token is REQUIRED. If there is no token the request is
 * not even sent: a 401 error is thrown straight away.
 */

function makeError(message, status, data) {
  const error = new Error(message);
  error.response = { status, data };
  return error;
}

// Readable text for any department error
export function getDepartmentErrorMessage(error, fallback) {
  const status = error?.response?.status;
  const data = error?.response?.data;

  // What the server itself said (shown so the real reason is visible)
  const fromServer =
    (typeof data === "string" && data.trim().length < 200 && data.trim()) ||
    data?.error ||
    data?.message ||
    data?.detail ||
    "";

  if (status === 401) {
    // 401 only means "the server did not accept the token". It does not
    // always mean the token expired, so say what the server said.
    return fromServer
      ? `Login not accepted by the server (401): ${fromServer}`
      : "The server did not accept your login token (401). Try logging out and in again.";
  }

  if (status === 403) {
    return fromServer
      ? `Not allowed (403): ${fromServer}`
      : "You do not have permission to view departments (403).";
  }

  if (fromServer) return String(fromServer);

  if (error?.code === "ERR_NETWORK") {
    return "Cannot reach the server. This is usually a network problem or the server blocking this website (CORS).";
  }

  return fallback || error?.message || "Something went wrong.";
}

export const departmentService = {
  // POST https://api.abhijeetplastics.co.in/dept/listdept
  // body: { tenant_id }
  // response: [ { id, tenant_id, department, ... } ]
  listDepartments: async (tenantId, { signal } = {}) => {
    if (tenantId === undefined || tenantId === null || tenantId === "") {
      throw makeError("Select a tenant first.", 400);
    }

    const token = useAuthStore.getState().token;

    // Bearer token is a must
    if (!token) {
      throw makeError("You are not logged in.", 401);
    }

    const response = await axios.post(
      API_ENDPOINTS.DEPARTMENTS.LIST,
      buildListDepartmentsPayload(tenantId),
      {
        signal,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data;

    // Some backends answer 200 with { error: "..." } or { success: false }: turn that into a real error
    if (
      data &&
      !Array.isArray(data) &&
      typeof data === "object" &&
      (data.error || data.success === false || data.sucess === false)
    ) {
      throw makeError(
        String(data.error || data.message || "Unable to load departments."),
        response.status,
        data
      );
    }

    return data;
  },

  // POST https://api.abhijeetplastics.co.in/dept/createdept
  // body: { department }
  // response: { id, tenant_id, department, created_by, ... }
  // error:    { error: "department already exists" }
  // The tenant is taken by the server from the Bearer token.
  createDepartment: async (payload) => {
    const token = useAuthStore.getState().token;

    // Bearer token is a must
    if (!token) {
      throw makeError("You are not logged in.", 401);
    }

    const response = await axios.post(
      API_ENDPOINTS.DEPARTMENTS.CREATE,
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data;

    // Some backends answer 200 with { error: "..." } or { success: false }: turn that into a real error
    if (
      data &&
      typeof data === "object" &&
      (data.error || data.success === false || data.sucess === false)
    ) {
      throw makeError(
        String(data.error || data.message || "Unable to create department."),
        response.status,
        data
      );
    }

    return data;
  },
};