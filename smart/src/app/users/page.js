import { UsersView } from "@/features/users/views/users-view";
import DashboardLayout from "@/components/layout/dashboard-layout";

export default function UsersPage() {
  return ( 
    <DashboardLayout>
      <UsersView />
    </DashboardLayout>
  );

}