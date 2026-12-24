"use client";

import { useMemo, useState } from "react";
import { useCreateUserMutation, useRolesQuery } from "../queries/user.queries";
import { DEFAULT_PERMISSIONS } from "../models/user.model";
import { getErrorMessage } from "../services/user.service";
// Adjust this import if your hook returns a different shape.
// Expected: { options: [{ value, label }], isLoading }
import { useDepartmentOptions } from "@/features/departments/view-models/use-department-options";

const EMPTY = {
  role_id: "",
  department_id: "",
  employee_id: "",
  user_name: "",
  phone: "",
  email: "",
  password: "",
};

export function useCreateUserViewModel({ onDone }) {
  const [form, setForm] = useState(EMPTY);
  const [permissions, setPermissions] = useState(DEFAULT_PERMISSIONS);
  const [errors, setErrors] = useState({});

  const rolesQuery = useRolesQuery();
  const deptQuery = useDepartmentOptions();
  const mutation = useCreateUserMutation();

  const roles = rolesQuery.data ?? [];
  const departments = deptQuery?.options ?? [];
  const noRoles = !rolesQuery.isLoading && roles.length === 0;

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const togglePermission = (key) =>
    setPermissions((p) => ({ ...p, [key]: !p[key] }));

  const validate = () => {
    const e = {};
    if (!form.role_id) e.role_id = "Select a role";
    if (!form.department_id) e.department_id = "Select a department";
    if (!form.employee_id.trim()) e.employee_id = "Employee ID is required";
    else if (/\s/.test(form.employee_id)) e.employee_id = "No spaces allowed";
    if (!form.user_name.trim()) e.user_name = "Name is required";
    if (!/^\d{10,15}$/.test(form.phone.trim())) e.phone = "Enter 10 to 15 digits";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email";
    if (form.password.length < 8) e.password = "Use at least 8 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    mutation.mutate(
      {
        user: {
          role_id: Number(form.role_id),
          employee_id: form.employee_id.trim(),
          user_name: form.user_name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          password: form.password,
        },
        user_dept: { department_id: Number(form.department_id), ...permissions },
      },
      { onSuccess: () => onDone?.() }
    );
  };

  return {
    form,
    errors,
    permissions,
    roles,
    departments,
    rolesLoading: rolesQuery.isLoading,
    deptLoading: Boolean(deptQuery?.isLoading),
    noRoles,
    isSubmitting: mutation.isPending,
    submitError: mutation.isError ? getErrorMessage(mutation.error) : null,
    setField,
    togglePermission,
    submit,
  };
}