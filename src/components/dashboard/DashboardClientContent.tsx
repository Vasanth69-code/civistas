'use client';

import { DashboardStats } from '@/components/dashboard/DashboardStats';
import { IssueCharts } from '@/components/dashboard/IssueCharts';
import { RecentIssues } from '@/components/dashboard/RecentIssues';
import type { DashboardStats as StatsType, IssuesByCategory, IssueReport } from '@/lib/types';
import dynamic from 'next/dynamic';

const DynamicIssueMap = dynamic(() => import('@/components/dashboard/DynamicIssueMap'), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-muted animate-pulse rounded-lg" />,
});

type DashboardClientContentProps = {
  stats: StatsType;
  issuesByCategory: IssuesByCategory[];
  issueReports: IssueReport[];
};

export function DashboardClientContent({ stats, issuesByCategory, issueReports }: DashboardClientContentProps) {
  return (
    <div className="space-y-6">
      <DashboardStats stats={stats} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <IssueCharts data={issuesByCategory} />
        </div>
        <div className="lg:col-span-3 h-[400px]">
          <DynamicIssueMap reports={issueReports} />
        </div>
      </div>
      <RecentIssues issues={issueReports} />
    </div>
  );
}
