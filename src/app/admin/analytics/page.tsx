'use client';

import { issueReports } from "@/lib/data";
import { IssueReport } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, ResponsiveContainer, Pie, PieChart, Cell } from "recharts";
import { TrendingUp, CheckCircle, Clock } from "lucide-react";
import { useMemo } from "react";
import { format, subDays, startOfDay } from 'date-fns';

const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

export default function AdminAnalyticsPage() {
  const issuesByStatus = useMemo(() => {
    return issueReports.reduce((acc, issue) => {
      const status = issue.status;
      const existing = acc.find(item => item.name === status);
      if (existing) {
        existing.value++;
      } else {
        acc.push({ name: status, value: 1 });
      }
      return acc;
    }, [] as { name: string; value: number }[]);
  }, []);

  const issuesByDepartment = useMemo(() => {
    return issueReports.reduce((acc, issue) => {
      const department = issue.department || "Unassigned";
      const existing = acc.find(item => item.name === department);
      if (existing) {
        existing.count++;
      } else {
        acc.push({ name: department, count: 1 });
      }
      return acc;
    }, [] as { name: string; count: number }[]);
  }, []);
  
  const issuesOverTime = useMemo(() => {
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = subDays(new Date(), i);
      return format(startOfDay(date), 'yyyy-MM-dd');
    }).reverse();

    const counts = issueReports.reduce((acc, issue) => {
      const date = format(startOfDay(new Date(issue.reportedAt)), 'yyyy-MM-dd');
      if (last30Days.includes(date)) {
        acc[date] = (acc[date] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    return last30Days.map(date => ({
      date: format(new Date(date), 'MMM d'),
      count: counts[date] || 0,
    }));
  }, []);

  const chartConfig: ChartConfig = {
    count: { label: "Count", color: "hsl(var(--chart-1))" },
    value: { label: "Count" },
    ...issuesByStatus.reduce((acc, status, i) => {
        acc[status.name] = { label: status.name, color: COLORS[i % COLORS.length]};
        return acc;
    }, {} as ChartConfig)
  };
  
  const departmentChartConfig: ChartConfig = {
    count: { label: "Reports", color: "hsl(var(--chart-1))" },
  };

  const totalReports = issueReports.length;
  const resolvedReports = issueReports.filter(i => i.status === 'Resolved').length;
  const pendingReports = totalReports - resolvedReports;

  return (
    <div className="space-y-6">
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Resolution Time</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.5 Days</div>
            <p className="text-xs text-muted-foreground">-10% from last month</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Resolved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resolvedReports}</div>
            <p className="text-xs text-muted-foreground">Across all departments</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingReports}</div>
             <p className="text-xs text-muted-foreground">Across all departments</p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Busiest Department</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Public Works</div>
            <p className="text-xs text-muted-foreground">Most reports this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Issues by Status</CardTitle>
            <CardDescription>A breakdown of all reported issues by their current status.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="value" hideLabel />} />
                <Pie data={issuesByStatus} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                   {issuesByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={chartConfig[entry.name]?.color} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Issues by Department</CardTitle>
            <CardDescription>Number of open and closed issues per department.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={departmentChartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={issuesByDepartment} layout="vertical" margin={{ left: 20, right: 20 }}>
                  <CartesianGrid horizontal={false} />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={10} width={100} />
                  <XAxis dataKey="count" type="number" hide />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                  <Bar dataKey="count" fill="var(--color-count)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>New Reports Over Last 30 Days</CardTitle>
          <CardDescription>Tracking the trend of new issues being reported.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <LineChart data={issuesOverTime} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

    </div>
  );
}
