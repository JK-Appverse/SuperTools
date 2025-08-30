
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
import { Loader2, Copy, Wand2, PartyPopper } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { enhanceWish } from "@/ai/flows/wish-enhancer";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";

const tones = ["Heart-touching", "Funny", "Formal", "Poetic", "Casual"];
const languages = ["English", "Hindi", "Spanish", "French"];

export default function WishEnhancerPage() {
  const [wishText, setWishText] = useState("Happy Birthday");
  const [tone, setTone] = useState("Heart-touching");
  const [language, setLanguage] = useState("English");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!wishText.trim()) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please enter a wish to enhance.",
      });
      return;
    }

    setIsGenerating(true);
    setSuggestions([]);
    try {
      const result = await enhanceWish({ wishText, tone, language });
      setSuggestions(result.suggestions);
      toast({
        title: "Suggestions Ready!",
        description: "Here are some creative ways to share your wish.",
      });
    } catch (error) {
      console.error("Failed to enhance wish:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "The message has been copied to your clipboard.",
    });
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PartyPopper className="w-6 h-6 text-primary" />
            AI Wish Enhancer
          </CardTitle>
          <CardDescription>
            Turn simple wishes into memorable messages with the power of AI.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="col-span-1 md:col-span-2 grid gap-1.5">
            <Label htmlFor="wish-text">Your Simple Wish</Label>
            <Input
              id="wish-text"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="e.g., Happy Anniversary"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="tone-select">Select Tone</Label>
            <Select onValueChange={setTone} defaultValue={tone} disabled={isGenerating}>
              <SelectTrigger id="tone-select">
                <SelectValue placeholder="Select Tone" />
              </SelectTrigger>
              <SelectContent>
                {tones.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="language-select">Select Language</Label>
            <Select onValueChange={setLanguage} defaultValue={language} disabled={isGenerating}>
              <SelectTrigger id="language-select">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang} value={lang}>
                    {lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={handleGenerate}
            className="w-full"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enhancing...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Enhance My Wish
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {(isGenerating || suggestions.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle>Your Enhanced Wishes</CardTitle>
            <CardDescription>
              Click the copy icon to use any of these messages.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isGenerating && (
              <div className="flex justify-center items-center p-8">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            )}
            {suggestions.map((suggestion, index) => (
              <div key={index}>
                <div className="p-4 bg-muted rounded-lg flex items-start justify-between gap-4">
                  <p className="flex-grow whitespace-pre-wrap">{suggestion}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopyToClipboard(suggestion)}
                    aria-label="Copy wish"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                {index < suggestions.length - 1 && <Separator className="my-4" />}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
