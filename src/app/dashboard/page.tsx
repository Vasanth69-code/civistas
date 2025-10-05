import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { userReports, type Issue } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
  Resolved: "default",
  "In Progress": "secondary",
  Reported: "outline",
};

export default function CitizenDashboard() {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold tracking-tight">My Reports</h1>
        <Button asChild>
          <Link href="/dashboard/report">
            <PlusCircle className="mr-2 h-4 w-4" /> Report New Issue
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Submitted Issues</CardTitle>
          <CardDescription>A list of all the civic issues you have reported.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Issue</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Reported On</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userReports.map((issue: Issue) => (
                <TableRow key={issue.id}>
                  <TableCell className="font-medium">{issue.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{issue.type}</Badge>
                  </TableCell>
                   <TableCell>
                    <Badge variant={statusVariant[issue.status]}>{issue.status}</Badge>
                  </TableCell>
                  <TableCell>{issue.location}</TableCell>
                  <TableCell>{new Date(issue.reportedAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
