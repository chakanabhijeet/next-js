/*
 * Path: src/app/departments/page.js
 *
 * The page address:  /departments
 * It only shows the view; all the work is in the departments feature.
 */

import DepartmentsView from "@/features/departments/views/departments-view";

export const metadata = {
  title: "Departments",
};

export default function DepartmentsPage() {
  return <DepartmentsView />;
}