import { AllReportsContent } from "@/components/admin/AllReportsContent";

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">All Issue Reports</h1>
      <p className="text-muted-foreground">
        Browse, filter, and manage all submitted issue reports from a single place.
      </p>
      <AllReportsContent />
    </div>
  );
}
