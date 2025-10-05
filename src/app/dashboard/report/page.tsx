import ReportIssueForm from "./report-issue-form";

export default function ReportIssuePage() {
  return (
    <div className="mx-auto grid w-full max-w-4xl items-start gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Report a New Issue</h1>
        <p className="text-muted-foreground">
          Help improve your community by reporting an issue. Upload a photo and let our AI assist you.
        </p>
      </div>
      <ReportIssueForm />
    </div>
  );
}
