import { AdminLayoutContent } from '@/components/admin/AdminLayoutContent';

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
    return <AdminLayoutContent>{children}</AdminLayoutContent>;
}
