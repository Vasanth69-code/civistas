
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { classifyCivicIssue } from "@/ai/flows/classify-civic-issue";
import { ClassifyCivicIssueOutput } from "@/ai/flows/classify-civic-issue.types";
import { routeIssueToDepartment } from "@/ai/flows/route-issue-to-department";
import { sendNotification } from "@/ai/flows/send-notification";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Bot, Loader2, Upload, AlertCircle, Check } from "lucide-react";
import { GoogleMapsLocation, LocationData } from "@/components/GoogleMapsLocation";
import { LiveCapture } from "@/components/LiveCapture";
import { addIssueReport } from "@/lib/data";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  location: z.custom<LocationData>().refine(val => val, { message: "Location is required." }),
  severity: z.enum(["Low", "Medium", "High", "Critical"]),
});

export default function ReportIssueForm() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<Partial<ClassifyCivicIssueOutput> | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      severity: "Medium",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleLiveCapture = (file: File) => {
    processFile(file);
  }

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUri = reader.result as string;
      setImagePreview(URL.createObjectURL(file));
      setImageDataUri(dataUri);
      setAiResult(null); 
    };
    reader.readAsDataURL(file);
  }

  const handleAnalyze = async () => {
    if (!imageDataUri) {
      toast({
        title: "No Image",
        description: "Please upload an image first.",
        variant: "destructive",
      });
      return;
    }
    setIsAnalyzing(true);
    try {
      const result = await classifyCivicIssue({ photoDataUri: imageDataUri });
      setAiResult(result);
      
      if (result.isCivicIssue) {
        form.setValue("title", result.title);
        form.setValue("description", result.description);
        if(result.severity !== 'N/A') {
          form.setValue("severity", result.severity);
        }
        toast({
          title: "Analysis Complete",
          description: "AI has filled in the details. Please review and submit.",
        });
      } else {
        toast({
          title: "Analysis Result",
          description: "This does not appear to be a civic issue. Please upload a different image.",
          variant: "destructive",
        });
      }

    } catch (error) {
      console.error("AI Analysis Error:", error);
      toast({
        title: "Analysis Failed",
        description: "Could not analyze the image. Please fill the form manually.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!imageDataUri || !aiResult?.isCivicIssue || !aiResult.issueType) {
      toast({
        title: "Missing Information",
        description: "Please upload and analyze a valid image before submitting.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    let newReportId: string | null = null;

    try {
        const departmentResult = await routeIssueToDepartment({
            photoDataUri: imageDataUri,
            description: values.description,
            category: aiResult.issueType,
        });

        const reportId = `ISS-${Date.now()}`;
        newReportId = reportId;
        
        const newReport = {
        ...values,
        id: reportId,
        status: 'Reported' as const,
        reportedAt: new Date().toISOString(),
        reporter: 'Jane Doe', 
        imageUrl: imageDataUri,
        imageHint: aiResult.tags?.join(' ') || 'civic issue',
        latitude: values.location.latitude ?? 0,
        longitude: values.location.longitude ?? 0,
        location: values.location.address,
        upvotes: 0,
        comments: [],
        category: aiResult.issueType as any || 'Other',
        department: departmentResult.department,
        };

        addIssueReport(newReport);
        
        toast({
            title: "Report Submitted!",
            description: `Thank you! Your report has been routed to the ${departmentResult.department}.`,
        });

        const notificationMessage = `✅ Hello! Your civic report has been submitted.\nReport ID: ${reportId}\nIssue: ${newReport.title}\nLocation: ${newReport.location}\nWe’ll notify you once it’s solved.`;
        
        const notificationResult = await sendNotification({
            phone: "+919999999999", 
            hasWhatsApp: true,
            message: notificationMessage,
        });

        if (!notificationResult.success) {
            console.warn("Notification sending failed but report was submitted:", notificationResult.error);
            toast({
                title: "Report Submitted (Notification Failed)",
                description: "Your report was submitted, but we couldn't send a confirmation.",
                variant: "destructive",
            });
        }
        
        router.push('/dashboard/issues');

    } catch (error) {
        console.error("Submission or Notification Error:", error);
        toast({
            title: "Submission Failed",
            description: `Could not submit your report. ${error instanceof Error ? error.message : ""}`,
            variant: "destructive",
        });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Issue Details</CardTitle>
        <CardDescription>Provide as much detail as possible. Use the AI assistant to speed up the process.</CardDescription>
      </CardHeader>
      <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="photo-upload"
                      className="relative flex flex-col items-center justify-center w-full aspect-video h-auto border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted"
                    >
                      {imagePreview ? (
                        <Image src={imagePreview} alt="Issue preview" layout="fill" objectFit="cover" className="rounded-lg" />
                      ) : (
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                          <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-muted-foreground">PNG, JPG or WEBM</p>
                        </div>
                      )}
                    </label>
                    <Input id="photo-upload" type="file" className="hidden" accept="image/*,video/*" onChange={handleFileChange} />
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-2">
                    <LiveCapture onCapture={handleLiveCapture} />
                    <Button type="button" onClick={handleAnalyze} disabled={!imagePreview || isAnalyzing} className="w-full">
                      {isAnalyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                      {isAnalyzing ? "Analyzing..." : "Analyze with AI"}
                    </Button>
                  </div>
                </div>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Large pothole on Elm Street" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Describe the issue in detail, or let AI do it for you after uploading an image." {...field} rows={4} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="severity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Severity</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select severity" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Low">Low</SelectItem>
                              <SelectItem value="Medium">Medium</SelectItem>
                              <SelectItem value="High">High</SelectItem>
                              <SelectItem value="Critical">Critical</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormItem>
                      <FormLabel>AI Tags</FormLabel>
                      <div className="flex flex-wrap gap-2 min-h-[40px] items-center p-2 rounded-md border border-input bg-background">
                        {isAnalyzing ? (
                           <div className="flex items-center gap-2 text-sm text-muted-foreground">
                             <Loader2 className="h-4 w-4 animate-spin" />
                             <span>Generating tags...</span>
                           </div>
                        ) : aiResult?.tags && aiResult.tags.length > 0 ? (
                          aiResult.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)
                        ) : (
                          <p className="text-sm text-muted-foreground">Run AI analysis to generate tags.</p>
                        )}
                      </div>
                    </FormItem>
                  </div>
                </div>
              </div>
               {aiResult && !aiResult.isCivicIssue && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Not a Civic Issue</AlertTitle>
                  <AlertDescription>
                    {aiResult.description || "The uploaded image does not appear to be a civic issue. Please upload a different image to proceed."}
                  </AlertDescription>
                </Alert>
              )}
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                    <FormItem>
                        <FormControl>
                            <GoogleMapsLocation onLocationSelect={field.onChange} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
                />


              <Button type="submit" className="w-full" disabled={isSubmitting || !aiResult?.isCivicIssue}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
                {isSubmitting ? "Submitting..." : "Submit Report"}
              </Button>
            </form>
          </Form>
      </CardContent>
    </Card>
  );
}
