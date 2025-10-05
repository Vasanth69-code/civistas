"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { classifyCivicIssue, ClassifyCivicIssueOutput } from "@/ai/flows/classify-civic-issue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Bot, Loader2, MapPin, Upload } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  description: z.string().min(10, "Description must be at least 10 characters."),
  location: z.string().min(5, "Location is required."),
  severity: z.enum(["Low", "Medium", "High", "Critical"]),
});

export default function ReportIssueForm() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<Partial<ClassifyCivicIssueOutput> | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      location: "",
      severity: "Medium",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setImagePreview(dataUri);
        setImageDataUri(dataUri);
        setAiResult(null); // Reset AI result when new image is uploaded
      };
      reader.readAsDataURL(file);
    }
  };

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
      form.setValue("title", result.title);
      form.setValue("description", result.description);
      form.setValue("severity", result.severity);
      setAiResult(result);
      toast({
        title: "Analysis Complete",
        description: "AI has filled in the details. Please review and submit.",
      });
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
  
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log("Form Submitted:", values);
    toast({
        title: "Report Submitted!",
        description: "Thank you for helping improve your community.",
    });
    router.push('/dashboard');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Issue Details</CardTitle>
        <CardDescription>Provide as much detail as possible. Use the AI assistant to speed up the process.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <label
              htmlFor="photo-upload"
              className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted"
            >
              {imagePreview ? (
                <Image src={imagePreview} alt="Issue preview" layout="fill" objectFit="cover" className="rounded-lg" />
              ) : (
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG or GIF (MAX. 800x400px)</p>
                </div>
              )}
            </label>
            <Input id="photo-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            <Button onClick={handleAnalyze} disabled={!imagePreview || isAnalyzing} className="w-full mt-4">
              {isAnalyzing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
              {isAnalyzing ? "Analyzing..." : "Analyze with AI"}
            </Button>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                      <Textarea placeholder="Describe the issue in detail..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <div className="flex items-center gap-2">
                      <FormControl>
                        <Input placeholder="e.g., 123 Main St" {...field} />
                      </FormControl>
                      <Button type="button" variant="outline" size="icon" aria-label="Get current location">
                        <MapPin className="h-4 w-4" />
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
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
                  <div className="flex flex-wrap gap-2 min-h-[40px] items-center">
                    {aiResult?.tags && aiResult.tags.length > 0 ? (
                      aiResult.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)
                    ) : (
                      <p className="text-sm text-muted-foreground">Run AI analysis to generate tags.</p>
                    )}
                  </div>
                </FormItem>
              </div>

              <Button type="submit" className="w-full">Submit Report</Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
