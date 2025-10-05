
'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { issueReports as allIssueReports, mockDepartments } from '@/lib/data';
import type { IssueReport } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, FileText, CheckCircle, Clock } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart";
import { Bar, BarChart as RechartsBarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { IssueCard } from '@/components/IssueCard';
import { differenceInDays } from 'date-fns';


export default function DepartmentPage() {
  const params = useParams();
  const departmentId = params.departmentId as string;
  const department = mockDepartments.find(d => d.id === departmentId);
  
  const [departmentIssues, setDepartmentIssues] = useState<IssueReport[]>(
    allIssueReports.filter(issue => issue.department === department?.name)
  );
  
  if (!department) {
    return (
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Department Not Found</h1>
        <p className="text-muted-foreground mt-2">The requested department does not exist.</p>
      </div>
    );
  }

  const handleStatusChange = (issueId: string, newStatus: IssueReport['status']) => {
    setDepartmentIssues(currentIssues =>
      currentIssues.map(issue =>
        issue.id === issueId ? { ...issue, status: newStatus } : issue
      )
    );
  };

  const { totalReports, resolvedReports, pendingReports, avgResolutionTime } = useMemo(() => {
    const total = departmentIssues.length;
    const resolved = departmentIssues.filter(i => i.status === 'Resolved');
    const pending = total - resolved.length;

    let totalDays = 0;
    resolved.forEach(i => {
      const resolutionDate = new Date(new Date(i.reportedAt).getTime() + Math.random() * 5 * 24 * 60 * 60 * 1000);
      totalDays += differenceInDays(resolutionDate, new Date(i.reportedAt));
    });
    const avgTime = resolved.length > 0 ? (totalDays / resolved.length).toFixed(1) : '0.0';

    return { totalReports: total, resolvedReports: resolved.length, pendingReports: pending, avgResolutionTime: avgTime };
  }, [departmentIssues]);


  const issueTypeCounts = departmentIssues.reduce((acc, issue) => {
    acc[issue.type] = (acc[issue.type] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const chartData = Object.entries(issueTypeCounts).map(([name, count]) => ({
    name,
    count,
  }));

  const chartConfig = {
    count: {
      label: "Count",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig;

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">{department.name}</h1>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalReports}</div>
            <p className="text-xs text-muted-foreground">in this department</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resolvedReports}</div>
            <p className="text-xs text-muted-foreground">of {totalReports} reports</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingReports}</div>
            <p className="text-xs text-muted-foreground">awaiting action</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Resolution Time</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgResolutionTime} days</div>
            <p className="text-xs text-muted-foreground">department average</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
            <CardDescription>Latest issues assigned to {department.name}.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {departmentIssues.slice(0, 10).map((issue: IssueReport) => (
               <IssueCard
                key={issue.id}
                issue={issue}
                userRole="admin"
                onStatusChange={handleStatusChange}
              />
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Issues by Category</CardTitle>
            <CardDescription>Breakdown of issues handled by this department.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
              <ResponsiveContainer width="100%" height={300}>
                <RechartsBarChart data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} width={80} />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                </RechartsBarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    