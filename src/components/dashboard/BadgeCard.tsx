'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { Badge } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Award, Star, Flame, Lock } from "lucide-react";
import type { LucideProps } from "lucide-react";

interface BadgeCardProps {
  badge: Badge;
  earned?: boolean;
}

const iconMap: { [key: string]: React.ComponentType<LucideProps> } = {
  Award,
  Star,
  Flame,
  Default: Lock,
};

export function BadgeCard({ badge, earned = false }: BadgeCardProps) {
  const Icon = iconMap[badge.icon] || iconMap.Default;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className={cn(
            "text-center transition-all transform hover:scale-105",
            !earned && "opacity-50"
          )}>
            <Card className={cn(
              "h-full",
              earned ? "border-primary/50 shadow-md bg-primary/5" : "bg-muted/50"
            )}>
              <CardContent className="p-4 sm:p-6 flex flex-col items-center justify-center h-full">
                <div className={cn(
                  "mx-auto h-12 w-12 sm:h-16 sm:w-16 rounded-full flex items-center justify-center mb-3",
                  earned ? "bg-primary/10 text-primary" : "bg-muted-foreground/10 text-muted-foreground/50"
                )}>
                  <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                </div>
                <h3 className={cn(
                    "font-semibold text-sm sm:text-base leading-tight",
                    earned ? "text-card-foreground" : "text-muted-foreground"
                )}>{badge.name}</h3>
              </CardContent>
            </Card>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{badge.description}</p>
          {!earned && <p className="text-xs text-muted-foreground mt-1">Keep contributing to unlock!</p>}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
