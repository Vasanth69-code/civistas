import { UserManagementTable } from "@/components/admin/UserManagementTable";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">User Management</h1>
       <p className="text-muted-foreground">
        View and manage all registered citizen and admin users.
      </p>
      <UserManagementTable />
    </div>
  );
}
