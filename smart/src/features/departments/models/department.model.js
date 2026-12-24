/*
 * Path: src/features/departments/models/department.model.js
 *
 * Turns the raw API answer into clean objects the screens can use.
 *
 * API item:
 *   { id, tenant_id, department, created_by, updated_by,
 *     created_at, updated_at, is_deleted }
 *
 * Clean item:
 *   { id, tenantId, name, label, isAll, createdAt, updatedAt }
 *
 *   name   the exact text from the server ("assembly")
 *   label  the text to show on screen ("Assembly")
 *   isAll  true for the "all" department (every department)
 */

// Words the backend spelled differently, shown the correct way on screen.
// (Add more here if the backend has other spelling mistakes.)
const LABEL_FIXES = {
  moilding: "Moulding",
};

export function formatDepartmentLabel(name) {
  const text = String(name ?? "").trim();

  if (!text) return "Unnamed";

  const fixed = LABEL_FIXES[text.toLowerCase()];
  if (fixed) return fixed;

  // "assembly" -> "Assembly", "quality control" -> "Quality Control"
  return text
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function normalizeDepartment(item) {
  const name = String(item?.department ?? "").trim();

  return {
    id: item?.id,
    tenantId: item?.tenant_id,
    name,
    label: formatDepartmentLabel(name),
    isAll: name.toLowerCase() === "all",
    createdAt: item?.created_at ?? null,
    updatedAt: item?.updated_at ?? null,
  };
}

/*
 * Accepts the answer as the API sends it today (a plain array) and also
 * { data: [...] } or { departments: [...] }, in case the backend wraps it later.
 * Deleted items and items without an id are dropped. "all" is listed first,
 * then the others A to Z.
 */
export function normalizeDepartmentList(raw) {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray(raw?.data)
    ? raw.data
    : Array.isArray(raw?.departments)
    ? raw.departments
    : [];

  return list
    .filter(
      (item) =>
        item &&
        item.is_deleted !== true &&
        item.id !== undefined &&
        item.id !== null
    )
    .map(normalizeDepartment)
    .sort((a, b) => {
      if (a.isAll !== b.isAll) return a.isAll ? -1 : 1;
      return a.label.localeCompare(b.label);
    });
}

// What the API expects in the request body
export function buildListDepartmentsPayload(tenantId) {
  const numeric = Number(tenantId);

  return { tenant_id: Number.isFinite(numeric) ? numeric : tenantId };
}

/* ---------------- create ---------------- */

// The name as it is sent to the API: trimmed, extra spaces removed
export function cleanDepartmentName(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

// What the API expects in the request body.
// (The tenant is NOT sent: the server takes it from the Bearer token.)
export function buildCreateDepartmentPayload(values) {
  return { department: cleanDepartmentName(values?.department) };
}

// Same name already in the list? (not case sensitive)
export function departmentNameExists(departments, name) {
  const wanted = cleanDepartmentName(name).toLowerCase();

  if (!wanted) return false;

  return (departments ?? []).some(
    (item) => String(item?.name ?? "").trim().toLowerCase() === wanted
  );
}