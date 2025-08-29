
"use client";

import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles, BookOpen, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateStory } from "@/ai/flows/story-generator";
import { Label } from "@/components/ui/label";

const languages = ["English", "Hindi", "Spanish", "French"];

export default function AiStoryGeneratorPage() {
  const [prompt, setPrompt] = useState("Chand");
  const [language, setLanguage] = useState("Hindi");
  const [result, setResult] = useState<{title: string, story: string} | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
        toast({ variant: "destructive", title: "Input Required", description: "Please enter a word to generate a story." });
        return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      const generatedResult = await generateStory({ prompt, language });
      setResult(generatedResult);
    } catch (error) {
      console.error("Story generation failed:", error);
      toast({ variant: "destructive", title: "Generation Failed" });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(`${result.title}\n\n${result.story}`);
    toast({ title: "Story Copied!" });
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><BookOpen/> AI Story Generator</CardTitle>
          <CardDescription>
            Enter a single word and select a language to generate a short story.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div>
                <Label htmlFor="prompt">Enter a Word</Label>
                <Input
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., Robot, Jungle, Magic..."
                />
            </div>
            <div>
                <Label htmlFor="language">Language</Label>
                <Select onValueChange={setLanguage} defaultValue={language}>
                  <SelectTrigger id="language"><SelectValue /></SelectTrigger>
                  <SelectContent>{languages.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                </Select>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
            {isGenerating ? <><Loader2 className="mr-2 animate-spin"/> Generating...</> : <><Sparkles className="mr-2"/> Generate Story</>}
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
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>{result.title}</CardTitle>
                    <CardDescription>Your AI-generated story</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                    <Copy/>
                </Button>
            </CardHeader>
            <CardContent className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                {result.story}
            </CardContent>
        </Card>
      )}
    </div>
  );
}
