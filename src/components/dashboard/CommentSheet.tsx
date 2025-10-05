'use client';

import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import type { IssueReport, Comment } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Send } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface CommentSheetProps {
  issue: IssueReport;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCommentCountChange: (newCount: number) => void;
}

export function CommentSheet({ issue, open, onOpenChange, onCommentCountChange }: CommentSheetProps) {
  const [comments, setComments] = useState<Comment[]>(issue.comments);
  const [newComment, setNewComment] = useState('');
  const userAvatar1 = PlaceHolderImages.find(img => img.id === 'user-avatar-1');
  const userAvatar2 = PlaceHolderImages.find(img => img.id === 'user-avatar-2');
  const userAvatar3 = PlaceHolderImages.find(img => img.id === 'user-avatar-3');

  const handleAddComment = () => {
    if (newComment.trim()) {
      const addedComment: Comment = {
        id: `c${issue.id}-${Date.now()}`,
        author: 'Citizen User', // In a real app, this would be the logged-in user
        avatarUrl: userAvatar1?.imageUrl ?? 'https://picsum.photos/seed/avatar1/100/100',
        avatarHint: userAvatar1?.imageHint ?? 'person portrait',
        text: newComment,
        createdAt: new Date().toISOString(),
      };
      const updatedComments = [...comments, addedComment];
      setComments(updatedComments);
      onCommentCountChange(updatedComments.length);
      setNewComment('');
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Comments on: &quot;{issue.title}&quot;</SheetTitle>
          <SheetDescription>
            Join the discussion about this issue.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1 -mx-6 px-6">
          <div className="space-y-6 py-4">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar>
                    <AvatarImage src={comment.avatarUrl} alt={comment.author} data-ai-hint={comment.avatarHint} />
                    <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm">{comment.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">{comment.text}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>No comments yet. Be the first to add one!</p>
              </div>
            )}
          </div>
        </ScrollArea>
        <SheetFooter className="mt-auto pt-4 border-t -mx-6 px-6 bg-background">
          <div className="flex w-full items-start space-x-2">
            <Avatar>
              <AvatarImage src={userAvatar1?.imageUrl} alt="Citizen User" data-ai-hint={userAvatar1?.imageHint} />
              <AvatarFallback>CU</AvatarFallback>
            </Avatar>
            <div className="flex-1">
               <Textarea
                placeholder="Write your comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[60px]"
              />
               <Button type="button" size="sm" onClick={handleAddComment} className="mt-2" disabled={!newComment.trim()}>
                <Send className="mr-2 h-4 w-4" />
                Post Comment
              </Button>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
