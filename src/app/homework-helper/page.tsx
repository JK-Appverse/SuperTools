
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles, BookCopy, FileUp, Trash2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getHomeworkAnswer } from "@/ai/flows/homework-helper";
import { HomeworkHelperOutput } from "@/ai/flows/homework-helper.schema";
import { Separator } from "@/components/ui/separator";

const languages = ["English", "Hindi", "Spanish", "French", "German"];

export default function HomeworkHelperPage() {
  const [questionText, setQuestionText] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [language, setLanguage] = useState("English");
  const [result, setResult] = useState<HomeworkHelperOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const imagePreviewUrl = imageFile ? URL.createObjectURL(imageFile) : null;

  const handleGenerateAnswer = async () => {
    if (!questionText.trim() && !imageFile) {
      toast({
        variant: "destructive",
        title: "Question Required",
        description: "Please type a question or upload an image.",
      });
      return;
    }
    
    setIsGenerating(true);
    setResult(null);

    let imageDataUri: string | undefined;
    if (imageFile) {
        const reader = new FileReader();
        imageDataUri = await new Promise((resolve) => {
            reader.onload = (e) => resolve(e.target?.result as string);
            reader.readAsDataURL(imageFile);
        });
    }

    try {
      const response = await getHomeworkAnswer({ 
          questionText: questionText.trim() || undefined, 
          imageDataUri, 
          language 
      });
      setResult(response);
      toast({
        title: "Answer Ready!",
        description: "Your explanation is ready to view.",
      });
    } catch (error) {
      console.error("Failed to get answer:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleRemoveImage = () => {
      setImageFile(null);
      if(imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookCopy className="w-6 h-6 text-primary" />
            AI Homework Helper
          </CardTitle>
          <CardDescription>
            Get answers and step-by-step explanations. Just upload a photo or type your question.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 text-center relative">
                {imagePreviewUrl ? (
                    <>
                        <Image src={imagePreviewUrl} alt="Question preview" width={200} height={200} className="max-h-48 w-auto rounded-md object-contain"/>
                        <Button variant="destructive" size="icon" className="absolute top-2 right-2" onClick={handleRemoveImage}>
                            <Trash2 className="h-4 w-4"/>
                        </Button>
                    </>
                ) : (
                    <>
                        <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
                        <p className="mb-2 text-muted-foreground">Upload a photo of your question</p>
                        <Input id="file-upload" type="file" className="sr-only" onChange={(e) => setImageFile(e.target.files?.[0] || null)} accept="image/*" />
                        <Button asChild variant="outline">
                          <label htmlFor="file-upload">Browse Image</label>
                        </Button>
                    </>
                )}
            </div>

            <div className="relative text-center">
                <Separator/>
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-sm text-muted-foreground">OR</span>
            </div>
            
            <Textarea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Type your question here..."
              disabled={isGenerating}
              className="h-24"
            />
            
            <div>
              <label htmlFor="language-select" className="text-sm font-medium">Language for Answer</label>
              <Select onValueChange={setLanguage} defaultValue={language} disabled={isGenerating}>
                <SelectTrigger id="language-select">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGenerateAnswer} className="w-full" disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Finding Answer...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Get Answer
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {isGenerating && (
        <Card className="flex items-center justify-center p-12">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </Card>
      )}

      {result && (
        <Card>
            <CardHeader>
                <CardTitle>Answer</CardTitle>
                <CardDescription>Here is the direct answer to your question.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="p-4 bg-muted rounded-lg font-semibold text-lg">{result.answer}</div>
            </CardContent>
            <Separator className="my-4"/>
            <CardHeader>
                <CardTitle>Explanation</CardTitle>
                <CardDescription>Here is the step-by-step explanation.</CardDescription>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
                {result.explanation}
            </CardContent>
        </Card>
      )}
    </div>
  );
}
