import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockDepartments } from "@/lib/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AllDepartmentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">All Departments</h1>
      <p className="text-muted-foreground">
        Select a department to view its specific issues and analytics.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockDepartments.map((dept) => (
          <Card key={dept.id}>
            <CardHeader>
              <CardTitle>{dept.name}</CardTitle>
              <CardDescription>View all issues and analytics for the {dept.name}.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href={`/admin/departments/${dept.id}`}>
                  View Department <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
