'use client';

import { RecentIssues } from "@/components/dashboard/RecentIssues";
import { issueReports } from "@/lib/data";
import { useTranslation } from "next-i18next";

export function AllIssuesPageContent() {
    const { t } = useTranslation('common');
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight mb-4">{t('all_issues_title')}</h1>
            <RecentIssues issues={issueReports} />
        </div>
    );
}
