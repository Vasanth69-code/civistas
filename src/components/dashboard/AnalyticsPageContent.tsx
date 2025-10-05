'use client';

import { issueReports } from "@/lib/data";
import type { DashboardStats, IssuesByCategory } from "@/lib/types";
import { DashboardClientContent } from "@/components/dashboard/DashboardClientContent";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BadgeCard } from "@/components/dashboard/BadgeCard";
import { mockUserProfile, mockBadges } from "@/lib/data";
import { useTranslation } from "next-i18next";

function getDashboardData() {
    const total = issueReports.length;
    const resolved = issueReports.filter(i => i.status === 'Resolved').length;
    const pending = total - resolved;

    const stats: DashboardStats = { total, resolved, pending };

    const issuesByCategory = issueReports.reduce((acc, issue) => {
        const category = acc.find(c => c.name === issue.type);
        if (category) {
            category.count++;
        } else {
            acc.push({ name: issue.type, count: 1 });
        }
        return acc;
    }, [] as IssuesByCategory[]);

    return { stats, issuesByCategory, issueReports };
}

export function AnalyticsPageContent() {
    const { t } = useTranslation('common');
    const { stats, issuesByCategory, issueReports } = getDashboardData();
    const user = mockUserProfile;
    const nextLevelPoints = (user.level + 1) * 100;
    const levelProgress = (user.points / nextLevelPoints) * 100;


    return (
        <div className="space-y-6">
            <h1 className="font-headline text-3xl font-bold tracking-tight">{t('your_impact')}</h1>
            <DashboardClientContent stats={stats} issuesByCategory={issuesByCategory} issueReports={issueReports} />
            
            <h2 className="font-headline text-2xl font-bold tracking-tight pt-8">{t('your_profile')}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                 <Card>
                    <CardHeader>
                        <CardTitle>{t('your_progress')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-sm text-muted-foreground">{t('level')}</p>
                                <p className="text-3xl font-bold">{user.level}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold">{user.points} / {nextLevelPoints} points</p>
                                <p className="text-xs text-muted-foreground">{t('points_to_next_level')}</p>
                            </div>
                        </div>
                        <Progress value={levelProgress} />
                        <div className="text-center">
                            <p className="font-semibold">{t('issues_reported', { count: user.reportsCount })}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>{t('your_badges')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {mockBadges.map(badge => (
                                <BadgeCard key={badge.id} badge={badge} earned={user.badges.includes(badge.id)} />
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
    )
}
