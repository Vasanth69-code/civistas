
'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import type { IssueReport } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { getIconForCategory } from '@/components/icons';
import { cn } from '@/lib/utils';
import { ArrowUp, Clock, MapPin, ArrowDown, MessageSquare, Building } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { CommentSheet } from './dashboard/CommentSheet';
import { Progress } from './ui/progress';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';


type IssueCardProps = {
  issue: IssueReport;
  userRole?: 'citizen' | 'admin';
  onStatusChange?: (issueId: string, newStatus: IssueReport['status']) => void;
};

const severityStyles: Record<IssueReport['severity'], string> = {
  Low: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
  Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800',
  High: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800',
  Critical: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800',
};

const statusStyles = {
  Reported: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800',
  'In Progress': 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/50 dark:text-orange-300 dark:border-orange-800',
  Resolved: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/50 dark:text-gray-400 dark:border-gray-800',
};

const statusProgress: Record<IssueReport['status'], number> = {
  Reported: 20,
  'In Progress': 60,
  Resolved: 100,
};

export function IssueCard({ issue, userRole = 'citizen', onStatusChange }: IssueCardProps) {
  const CategoryIcon = getIconForCategory(issue.category);
  const [upvotes, setUpvotes] = useState(issue.upvotes);
  const [vote, setVote] = useState<'up' | 'down' | null>(null);
  const [isCommentSheetOpen, setIsCommentSheetOpen] = useState(false);
  const [commentsCount, setCommentsCount] = useState(issue.comments.length);
  const [reportedAtTitle, setReportedAtTitle] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<IssueReport['status'] | null>(null);

  useEffect(() => {
    // This hook runs only on the client, after hydration
    setReportedAtTitle(new Date(issue.reportedAt).toLocaleString());
  }, [issue.reportedAt]);

  const handleUpvote = () => {
    if (vote === 'up') {
      setUpvotes(upvotes - 1);
      setVote(null);
    } else if (vote === 'down') {
      setUpvotes(upvotes + 2);
      setVote('up');
    } else {
      setUpvotes(upvotes + 1);
      setVote('up');
    }
  };

  const handleDownvote = () => {
    if (vote === 'down') {
      setUpvotes(upvotes + 1);
      setVote(null);
    } else if (vote === 'up') {
      setUpvotes(upvotes - 2);
      setVote('down');
    } else {
      setUpvotes(upvotes - 1);
      setVote('down');
    }
  };
  
  const handleComment = () => {
    setIsCommentSheetOpen(true);
  }

  const handleCommentCountChange = (newCount: number) => {
    setCommentsCount(newCount);
  }

  const handleStatusChange = (newStatus: IssueReport['status']) => {
    if (issue.status === 'Resolved' && onStatusChange) {
      setPendingStatus(newStatus);
      setShowConfirmation(true);
    } else if (onStatusChange) {
      onStatusChange(issue.id, newStatus);
    }
  };

  const confirmStatusChange = () => {
    if (pendingStatus && onStatusChange) {
      onStatusChange(issue.id, pendingStatus);
    }
    setShowConfirmation(false);
    setPendingStatus(null);
  };

  const cancelStatusChange = () => {
    setShowConfirmation(false);
    setPendingStatus(null);
  };


  return (
    <>
      <Card className="overflow-hidden transition-all hover:shadow-lg w-full">
        <div className="md:flex">
          <div className="md:w-1/3 relative h-48 md:h-auto">
            <Dialog>
              <DialogTrigger asChild>
                <div className="w-full h-full cursor-pointer">
                  <Image
                    src={issue.imageUrl}
                    alt={issue.description}
                    fill
                    className="object-cover"
                    data-ai-hint={issue.imageHint}
                  />
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-3xl p-0">
                <Image
                  src={issue.imageUrl}
                  alt={issue.description}
                  width={1200}
                  height={800}
                  className="object-contain rounded-lg"
                  data-ai-hint={issue.imageHint}
                />
              </DialogContent>
            </Dialog>
          </div>
          <div className="md:w-2/3 flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg font-headline">{issue.title}</CardTitle>
              <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground pt-1">
                <div className="flex items-center gap-1">
                  <CategoryIcon className="h-4 w-4" />
                  <span>{issue.category}</span>
                </div>
                {issue.department && (
                  <div className="flex items-center gap-1">
                    <Building className="h-4 w-4" />
                    <span>{issue.department}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span className="truncate">{issue.location}</span>
                </div>
                <div className="flex items-center gap-1" title={reportedAtTitle}>
                  <Clock className="h-4 w-4" />
                  <span>{formatDistanceToNow(new Date(issue.reportedAt), { addSuffix: true })}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <p className="text-sm text-muted-foreground line-clamp-2">{issue.description}</p>
               <div className="space-y-1">
                <Progress value={statusProgress[issue.status]} className="h-2" />
                <p className="text-xs text-muted-foreground text-right">{issue.status}</p>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={cn(severityStyles[issue.severity])}>
                  Severity: {issue.severity}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                {userRole === 'admin' ? (
                  <div className="flex items-center gap-2">
                     <span className="text-sm text-muted-foreground">Status:</span>
                     <Select 
                        value={issue.status} 
                        onValueChange={(value) => handleStatusChange(value as IssueReport['status'])}
                        disabled={!onStatusChange}
                      >
                        <SelectTrigger className="w-[180px] h-9">
                          <SelectValue placeholder="Update status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Reported">Reported</SelectItem>
                          <SelectItem value="In Progress">In Progress</SelectItem>
                          <SelectItem value="Resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Button variant={vote === 'up' ? 'default' : 'outline'} size="sm" className="gap-1" onClick={handleUpvote}>
                      <ArrowUp className="h-4 w-4" />
                      <span className="font-bold">{upvotes}</span>
                    </Button>
                    <Button variant={vote === 'down' ? 'destructive' : 'outline'} size="sm" className="gap-1" onClick={handleDownvote}>
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1" onClick={handleComment}>
                      <MessageSquare className="h-4 w-4" />
                      <span className="hidden sm:inline">Comment</span>
                      <span className="font-bold">{commentsCount}</span>
                    </Button>
                  </div>
                )}
              </div>
            </CardFooter>
          </div>
        </div>
      </Card>
      {userRole === 'citizen' && (
        <CommentSheet
          issue={issue}
          open={isCommentSheetOpen}
          onOpenChange={setIsCommentSheetOpen}
          onCommentCountChange={handleCommentCountChange}
        />
      )}
       <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This issue is already marked as resolved. Changing its status will reopen it. Do you want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={cancelStatusChange}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmStatusChange}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
