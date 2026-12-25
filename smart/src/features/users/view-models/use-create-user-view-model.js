"use client";

import { useState } from "react";
import { useCreateUserMutation, useRolesQuery } from "../queries/user.queries";
import { DEFAULT_PERMISSIONS } from "../models/user.model";
import { getErrorMessage } from "../services/user.service";
import { useUsersStore } from "../store/users.store";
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

  const createError = useUsersStore((s) => s.createError);
  const createErrorObj = useUsersStore((s) => s.createErrorObj);
  const setCreateError = useUsersStore((s) => s.setCreateError);

  const rolesQuery = useRolesQuery();
  const deptQuery = useDepartmentOptions();
  const mutation = useCreateUserMutation();

  const roles = rolesQuery.data ?? [];
  const departments = deptQuery?.options ?? [];
  const noRoles = !rolesQuery.isLoading && roles.length === 0;

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
    if (createError || createErrorObj) setCreateError("", null);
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
    setCreateError("", null);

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
      {
        onSuccess: () => {
          setCreateError("", null);
          onDone?.();
        },
        onError: (err) => {
          setCreateError(getErrorMessage(err), err);
        },
      }
    );
  };

  return {
    form,
    errors,
    permissions,
    roles,
    departments,
    rolesLoading: rolesQuery.isLoading,
    rolesError: rolesQuery.isError ? rolesQuery.error : null,
    retryRoles: () => rolesQuery.refetch(),
    deptLoading: Boolean(deptQuery?.isLoading),
    deptError: deptQuery?.isError ? deptQuery.error : null,
    retryDepts: () => deptQuery?.retry?.(),
    noRoles,
    isSubmitting: mutation.isPending,
    submitError: createError || (mutation.isError ? getErrorMessage(mutation.error) : null),
    submitErrorObj: createErrorObj || (mutation.isError ? mutation.error : null),
    setField,
    togglePermission,
    submit,
  };
}
