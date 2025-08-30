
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
import { Loader2, Wand2, BookOpen, Copy, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateStory } from "@/ai/flows/story-generator";
import { StoryGeneratorOutput } from "@/ai/flows/story-generator.schema";
import { Separator } from "@/components/ui/separator";

export default function AiStoryGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("English");
  const [story, setStory] = useState<StoryGeneratorOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateStory = async () => {
    if (!prompt.trim()) {
      toast({
        variant: "destructive",
        title: "Prompt Required",
        description: "Please enter a word or topic for the story.",
      });
      return;
    }

    setIsGenerating(true);
    setStory(null);
    try {
      const result = await generateStory({ prompt, language });
      setStory(result);
      toast({
        title: "Story Generated!",
        description: "Your new story is ready to be read.",
      });
    } catch (error) {
      console.error("Failed to generate story:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (!story) return;
    const storyText = `${story.title}\n\n${story.story}`;
    navigator.clipboard.writeText(storyText);
    toast({
      title: "Copied to Clipboard!",
      description: "The story has been copied.",
    });
  };

  const handleShare = async () => {
    if (!story) return;
    const storyText = `${story.title}\n\n${story.story}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: story.title,
          text: storyText,
        });
      } catch (error) {
        console.error("Error sharing story:", error);
        toast({
          variant: "destructive",
          title: "Sharing Failed",
          description: "Could not share the story.",
        });
      }
    } else {
      toast({
        variant: "destructive",
        title: "Not Supported",
        description: "Your browser does not support the Web Share API.",
      });
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-primary" />
            AI Story Generator
          </CardTitle>
          <CardDescription>
            Provide a word or a short prompt and a language, and let AI write a short story for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prompt-input" className="text-sm font-medium">Your Word/Prompt</label>
            <Input
              id="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A magical forest"
              disabled={isGenerating}
            />
          </div>
          <div>
            <label htmlFor="language-select" className="text-sm font-medium">Language</label>
            <Select onValueChange={setLanguage} defaultValue={language} disabled={isGenerating}>
              <SelectTrigger id="language-select">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
                <SelectItem value="Spanish">Spanish</SelectItem>
                <SelectItem value="French">French</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleGenerateStory}
            className="w-full"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Writing Your Story...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate Story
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

      {story && (
        <Card>
          <CardHeader>
            <CardTitle>{story.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap">
              {story.story}
            </div>
          </CardContent>
          <CardFooter className="flex-col sm:flex-row gap-2">
            <Button onClick={handleCopyToClipboard} variant="outline" className="w-full">
              <Copy className="mr-2 h-4 w-4" />
              Copy Story
            </Button>
            {typeof navigator !== 'undefined' && navigator.share && (
              <Button onClick={handleShare} className="w-full">
                <Share2 className="mr-2 h-4 w-4" />
                Share Story
              </Button>
            )}
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
