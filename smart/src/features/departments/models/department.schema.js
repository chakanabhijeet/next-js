/*
 * Path: src/features/departments/models/department.schema.js
 *
 * Form rules for "Add department" (zod).
 */

import { z } from "zod";

export const departmentSchema = z.object({
  department: z
    .string()
    .trim()
    .min(2, "Department name must be at least 2 characters")
    .max(50, "Department name must be 50 characters or less")
    .regex(
      /^[A-Za-z0-9][A-Za-z0-9 &._-]*$/,
      "Use letters, numbers, spaces and & . _ - only"
    ),
});