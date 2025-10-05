'use client';

import { RecentIssues } from "@/components/dashboard/RecentIssues";
import { issueReports } from "@/lib/data";

export function AllIssuesPageContent() {
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight mb-4">All Reported Issues</h1>
            <RecentIssues issues={issueReports} />
        </div>
    );
}
