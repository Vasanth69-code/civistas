'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { MessageSquare, ThumbsUp } from 'lucide-react';
import type { IssueReport } from "@/lib/types";
import { CommentSheet } from './CommentSheet';

const statusVariant: { [key: string]: "default" | "secondary" | "destructive" | "outline" } = {
    Resolved: "default",
    "In Progress": "secondary",
    Reported: "outline",
};

export function RecentIssues({ issues }: { issues: IssueReport[] }) {
    const [selectedIssue, setSelectedIssue] = useState<IssueReport | null>(null);
    const [commentCounts, setCommentCounts] = useState<{ [key: string]: number }>(
        issues.reduce((acc, issue) => ({ ...acc, [issue.id]: issue.comments.length }), {})
    );

    const handleCommentCountChange = (issueId: string, newCount: number) => {
        setCommentCounts(prev => ({ ...prev, [issueId]: newCount }));
    };

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Reports</CardTitle>
                    <CardDescription>An overview of the latest issues reported.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Issue</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {issues.map((issue) => (
                                <TableRow key={issue.id}>
                                    <TableCell>
                                        <div className="font-medium">{issue.title}</div>
                                        <div className="text-sm text-muted-foreground">{issue.type}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={statusVariant[issue.status]}>{issue.status}</Badge>
                                    </TableCell>
                                    <TableCell>{issue.location}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <ThumbsUp className="h-4 w-4" />
                                                <span className="sr-only">Upvote</span>
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 relative" onClick={() => setSelectedIssue(issue)}>
                                                <MessageSquare className="h-4 w-4" />
                                                <span className="sr-only">Comments</span>
                                                {commentCounts[issue.id] > 0 && (
                                                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                                        {commentCounts[issue.id]}
                                                    </span>
                                                )}
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            {selectedIssue && (
                <CommentSheet
                    issue={selectedIssue}
                    open={!!selectedIssue}
                    onOpenChange={(open) => {
                        if (!open) {
                            setSelectedIssue(null);
                        }
                    }}
                    onCommentCountChange={(newCount) => handleCommentCountChange(selectedIssue.id, newCount)}
                />
            )}
        </>
    );
}
