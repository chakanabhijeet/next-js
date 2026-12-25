"use client";

/*
 * Path: src/features/departments/view-models/use-create-department-view-model.js
 *
 * Logic of the "Add department" popup:
 *   - form (react-hook-form + zod)
 *   - save (TanStack Query mutation, Bearer token required)
 *   - popup state (Zustand)
 *
 * The department is created in the tenant of the logged-in user.
 * The server reads that tenant from the Bearer token.
 */

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  departmentService,
  getDepartmentErrorMessage,
} from "../services/department.service";
import { departmentSchema } from "../models/department.schema";
import {
  buildCreateDepartmentPayload,
  departmentNameExists,
  normalizeDepartment,
} from "../models/department.model";
import { departmentKeys } from "../queries/department.queries";
import { useDepartmentsStore } from "../store/departments.store";
import { useDepartmentOptions } from "./use-department-options";

const EMPTY_FORM = { department: "" };

export function useCreateDepartmentViewModel() {
  const queryClient = useQueryClient();

  // Popup state (Zustand)
  const isOpen = useDepartmentsStore((state) => state.isCreateOpen);
  const serverError = useDepartmentsStore((state) => state.createError);
  const serverErrorObj = useDepartmentsStore((state) => state.createErrorObj);
  const createdDepartment = useDepartmentsStore(
    (state) => state.createdDepartment
  );
  const closeCreate = useDepartmentsStore((state) => state.closeCreate);
  const setCreateError = useDepartmentsStore((state) => state.setCreateError);
  const setCreatedDepartment = useDepartmentsStore(
    (state) => state.setCreatedDepartment
  );
  const addAnother = useDepartmentsStore((state) => state.addAnother);

  // The list already on screen (shared saved list, no extra request)
  const { departments, tenantId } = useDepartmentOptions();

  // Form fields (react-hook-form)
  const form = useForm({
    resolver: zodResolver(departmentSchema),
    defaultValues: EMPTY_FORM,
    mode: "onTouched",
  });

  const createMutation = useMutation({
    mutationFn: (values) =>
      departmentService.createDepartment(buildCreateDepartmentPayload(values)),

    onSuccess: (data) => {
      // Shows the department exactly as the server saved it
      setCreatedDepartment(normalizeDepartment(data));
      form.reset(EMPTY_FORM);

      // Appears in the list straight away...
      if (data?.tenant_id !== undefined && data?.tenant_id !== null) {
        queryClient.setQueryData(
          departmentKeys.list(data.tenant_id),
          (old) => (Array.isArray(old) ? [...old, data] : old)
        );
      }

      // ...then the list is confirmed with the server in the background
      queryClient.invalidateQueries({ queryKey: departmentKeys.all });
    },

    onError: (error) => {
      const message = getDepartmentErrorMessage(
        error,
        "Unable to create the department. Please try again."
      );

      // "department already exists" belongs under the name field
      if (/exist/i.test(message)) {
        form.setError("department", { type: "server", message });
        return;
      }

      setCreateError(message, error);
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setCreateError("", null);

    // Quick check on the list we already have (the server checks again)
    if (departmentNameExists(departments, values.department)) {
      form.setError("department", {
        type: "validate",
        message: "This department already exists",
      });
      return;
    }

    createMutation.mutate(values);
  });

  const close = () => {
    if (createMutation.isPending) return;

    form.reset(EMPTY_FORM);
    closeCreate();
  };

  return {
    isOpen,
    tenantId,
    existingNames: departments.map((item) => item.name.toLowerCase()),
    form,
    onSubmit,
    close,
    isSaving: createMutation.isPending,
    serverError,
    serverErrorObj,
    createdDepartment,
    addAnother: () => {
      form.reset(EMPTY_FORM);
      addAnother();
    },
  };
}