
import { BASE_URL1 } from "./constants";
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${BASE_URL1}/users/loginuser`,
  },

  DASHBOARD: {
    SUMMARY: "/dashboard",
  },

  PRODUCTS: {
    LIST: "/products",
    DETAIL: (id) => `/products/${id}`,
  },

  PERMISSIONS: {
    CREATE: "/permission/createpermission",
  },

  PRODUCTION: {
    // Assembly machines, live (today)
    ASSEMBLY_SHIFT: "/proddata/assemblyshift",

    // Assembly machines, past dates (same server as ASSEMBLY_SHIFT)
    PROD_DATA: "/proddata/yesterday",

    // Injection moulding (2700 ton machine). This API runs on a DIFFERENT
    // server, so the full address is used (axios ignores the base URL when
    // the address is complete).
    IMM_SHIFTWISE: "/proddata/immshiftwise",

    // Injection moulding shot log (last shots, min / max / avg cycle time).
    // Also a different server, so the full address is used.
    // IMM_LOG: "http://192.168.7.144:8000/proddata/immlog",//last shots api 
  },

  TENANTS: {
    CREATE: `${BASE_URL1}/tenant/createtenant`,
    LIST: `${BASE_URL1}/tenant/list`,
    VERIFY: `${BASE_URL1}/tenant/verifytenant`,
  },

  DEPARTMENTS: {
    // POST  needs:  Authorization: Bearer <token>
    LIST: `${BASE_URL1}/dept/dtl`,
    CREATE: `${BASE_URL1}/dept/createdept`,
  },

  USERS: {
    LIST: `${BASE_URL1}/users/allusers`,
    CREATE_WITH_DEPT: `${BASE_URL1}/users/createuserdept`,
    VERIFY: `${BASE_URL1}/users/verifytenantuser`,
    RESET_PASSWORD: `${BASE_URL1}/users/resetpass`,
  },

  USER_ROLES: {
    CREATE: `${BASE_URL1}/user-role/createrolesuper`,
    DELETE: `${BASE_URL1}/user-role/delete`,
    TENANT_LIST: `${BASE_URL1}/user-role/tenant/list`,
  },
};
