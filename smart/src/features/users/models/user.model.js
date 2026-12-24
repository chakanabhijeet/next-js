import { formatUserName } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Response mapping. Everything the UI knows about the API lives HERE.
// If your backend renames or adds a field, add its name to the alias list
// below. No other file needs to change.
// ---------------------------------------------------------------------------

export const USER_FIELD_ALIASES = {
  id: ["id", "user_id"],
  tenantId: ["tenant_id", "tenantId"],
  roleId: ["role_id", "roleId"],
  roleName: ["user_role", "role_name", "roleName", "role"],
  deptId: ["dept_id", "department_id", "deptId", "departmentId"],
  deptName: ["department", "dept_name", "department_name", "deptName", "departmentName"],
  employeeId: ["employee_id", "employeeId", "emp_id", "empId", "emp_code"],
  userName: ["user_name", "userName", "username", "name", "full_name", "fullName", "employee_name", "emp_name", "display_name"],
  phone: ["phone", "mobile", "phone_number"],
  email: ["email", "email_id"],
  isVerified: ["is_verified", "isVerified", "verified"],
  isActive: ["is_active", "isActive", "active"],
  createdAt: ["created_at", "createdAt"],
};

const pick = (obj, keys) => {
  for (const k of keys) {
    const v = obj?.[k];
    if (v !== undefined && v !== null && v !== "") return v;
  }
  return undefined;
};

const toBool = (v) => v === true || v === "true" || v === 1 || v === "1";

const A = USER_FIELD_ALIASES;

const hasEmployeeId = (x) => pick(x, A.employeeId) !== undefined;

// Finds the array in [], { users: [] }, { data: [] }, { data: { users: [] } } ...
export const extractList = (data) => {
  if (Array.isArray(data)) return data;
  for (const k of ["users", "data", "user_list", "items", "results", "roles", "user_roles", "list"]) {
    const v = data?.[k];
    if (Array.isArray(v)) return v;
    if (v && typeof v === "object") {
      const inner = extractList(v);
      if (inner.length) return inner;
    }
  }
  return [];
};

// isVerified / isActive stay undefined when the API does not send them,
// so the table can hide those columns instead of showing fake values.
export const normalizeUser = (raw = {}) => {
  const nested = raw?.User ?? raw?.user;
  const u = nested && typeof nested === "object" ? { ...raw, ...nested } : raw;
  const roleRaw = pick(u, A.roleName);
  const deptRaw = pick(u, A.deptName);
  const verified = pick(u, A.isVerified);
  const active = pick(u, A.isActive);
  return {
    id: pick(u, A.id),
    tenantId: pick(u, A.tenantId),
    roleId: pick(u, A.roleId),
    roleName:
      roleRaw && typeof roleRaw === "object"
        ? pick(roleRaw, ["user_role", "name"])
        : roleRaw,
    deptId: pick(u, A.deptId),
    deptName:
      deptRaw && typeof deptRaw === "object"
        ? pick(deptRaw, ["department", "name", "label"])
        : deptRaw,
    employeeId: String(pick(u, A.employeeId) ?? ""),
    userName: formatUserName(pick(u, A.userName) ?? ""),
    phone: pick(u, A.phone) ?? "",
    email: pick(u, A.email) ?? "",
    isVerified: verified === undefined ? undefined : toBool(verified),
    isActive: active === undefined ? undefined : toBool(active),
    createdAt: pick(u, A.createdAt) ?? null,
  };
};

// Prefer user rows (rows with employee_id); falls back to all rows if none carry employee_id.
export const normalizeUsersResponse = (data) => {
  const list = extractList(data).filter((item) => item && item.is_deleted !== true);
  const withEmployee = list.filter(hasEmployeeId);
  return (withEmployee.length > 0 ? withEmployee : list).map(normalizeUser);
};

// POST /users/createuserdept -> { User, UserDeptResponse }
export const normalizeCreateResponse = (data) => {
  const user = data?.User ?? data?.user ?? data;
  const deptId = data?.UserDeptResponse?.department_id ?? data?.user_dept?.department_id;
  return normalizeUser(
    deptId !== undefined && user && typeof user === "object"
      ? { ...user, dept_id: user.dept_id ?? deptId }
      : user
  );
};

// PATCH /users/verifyuser -> "user verified successfully" | "already verified" | { message }
export const normalizeVerifyUserResponse = (data) => {
  const text =
    typeof data === "string"
      ? data.trim()
      : String(data?.message || data?.msg || data?.detail || data?.error || data?.status || "").trim();

  return {
    message: text || "User verified successfully",
    alreadyVerified: /already/i.test(text),
  };
};

export const normalizeRole = (r = {}) => ({
  id: r.id,
  tenantId: pick(r, A.tenantId),
  name: String(r.user_role ?? ""),
});

// Roles come from role rows. If the endpoint returns users instead, roles are
// built from each user's role_id + role name so the dropdown keeps working.
export const normalizeRolesResponse = (data) => {
  const list = extractList(data);
  const roles = new Map();
  list.forEach((x) => {
    if (!x) return;
    if (hasEmployeeId(x)) {
      const u = normalizeUser(x);
      if (u.roleId !== undefined && u.roleName)
        roles.set(u.roleId, { id: u.roleId, tenantId: u.tenantId, name: String(u.roleName) });
    } else if (x.user_role) {
      roles.set(x.id, normalizeRole(x));
    }
  });
  return [...roles.values()];
};

export const PERMISSION_FIELDS = [
  { key: "view", label: "View", hint: "See the department data" },
  { key: "read_perm", label: "Read", hint: "Read records" },
  { key: "create_perm", label: "Create", hint: "Add new records" },
  { key: "update_perm", label: "Update", hint: "Edit records" },
  // { key: "delete_perm", label: "Delete", hint: "Remove records" },
  { key: "temp_update_permission", label: "Temporary update", hint: "Short-term edit access" },
];

export const DEFAULT_PERMISSIONS = {
  view: true,
  read_perm: true,
  create_perm: false,
  update_perm: false,
  delete_perm: false,
  temp_update_permission: false,
  super_permission: false,
};

// Suggested roles for a plastics production plant.
export const ROLE_PRESETS = [
  "plant head",
  "production manager",
  "manager",
  "asst manager",
  "shift incharge",
  "supervisor",
  "line leader",
  "operator",
  "quality inspector",
  "maintenance",
  "store keeper",
  "dispatch",
  "user",
];