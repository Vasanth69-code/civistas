import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function AdminAnalyticsPage() {
  return (
    <div className="flex items-center justify-center h-full">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
            <Construction className="h-10 w-10 text-primary" />
          </div>
          <CardTitle>Feature In Development</CardTitle>
          <CardDescription>
            The city-wide analytics dashboard is currently under construction. Please check back later!
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
