'use client';

import { useState } from 'react';
import type { IssueReport } from "@/lib/types";
import { IssueCard } from '../IssueCard';

export function RecentIssues({ issues: initialIssues }: { issues: IssueReport[] }) {
    const [issues, setIssues] = useState(initialIssues);

    const handleStatusChange = (issueId: string, newStatus: IssueReport['status']) => {
        setIssues(currentIssues =>
            currentIssues.map(issue =>
                issue.id === issueId ? { ...issue, status: newStatus } : issue
            )
        );
    };
    
    return (
        <div className="space-y-4">
            {issues.map((issue) => (
                <IssueCard 
                    key={issue.id} 
                    issue={issue} 
                    userRole="citizen"
                    onStatusChange={handleStatusChange} 
                />
            ))}
        </div>
    );
}
