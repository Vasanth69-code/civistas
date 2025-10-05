import { issueReports } from "@/lib/data";
import type { DashboardStats, IssuesByCategory, IssueReport } from "@/lib/types";
import { DashboardClientContent } from "@/components/dashboard/DashboardClientContent";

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

export default function CitizenDashboard() {
    const { stats, issuesByCategory, issueReports } = getDashboardData();
    return <DashboardClientContent stats={stats} issuesByCategory={issuesByCategory} issueReports={issueReports} />;
}
