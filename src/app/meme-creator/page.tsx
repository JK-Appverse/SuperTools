
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Wand2, Download, ImagePlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateMemeImage } from "@/ai/flows/meme-image-generator";

export default function MemeCreatorPage() {
  const [prompt, setPrompt] = useState("");
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateImage = async () => {
    if (!prompt) {
      toast({
        variant: "destructive",
        title: "Prompt Required",
        description: "Please enter a prompt to generate an image.",
      });
      return;
    }
    setIsGenerating(true);
    setImageUrl(null);
    try {
      const result = await generateMemeImage({ prompt });
      setImageUrl(result.imageUrl);
    } catch (error) {
      console.error("Failed to generate meme image:", error);
      toast({
        variant: "destructive",
        title: "Image Generation Failed",
        description: "Something went wrong. Please try another prompt.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>AI Meme Creator</CardTitle>
        <CardDescription>
          Generate a meme image with AI and add your own text.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter a prompt for the meme background (e.g., 'a confused cat looking at math equations')"
            disabled={isGenerating}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <Input
                value={topText}
                onChange={(e) => setTopText(e.target.value)}
                placeholder="Top Text"
              />
              <Input
                value={bottomText}
                onChange={(e) => setBottomText(e.target.value)}
                placeholder="Bottom Text"
              />
          </div>
          <Button onClick={handleGenerateImage} className="w-full" disabled={isGenerating}>
            {isGenerating ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Image...</> : <><ImagePlus className="mr-2 h-4 w-4" /> Generate Meme Image</>}
          </Button>
        </div>
        
        <div className="relative w-full aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
            {isGenerating && <Loader2 className="w-10 h-10 animate-spin text-primary" />}
            {!isGenerating && !imageUrl && <Wand2 className="w-16 h-16 text-muted-foreground/30" />}
            {imageUrl && (
                <>
                    <Image src={imageUrl} alt="Generated Meme" layout="fill" objectFit="contain" />
                    <div className="absolute inset-0 flex flex-col justify-between p-4 text-center">
                        <p className="text-4xl font-extrabold text-white uppercase" style={{ textShadow: '2px 2px 4px #000' }}>
                            {topText}
                        </p>
                        <p className="text-4xl font-extrabold text-white uppercase" style={{ textShadow: '2px 2px 4px #000' }}>
                            {bottomText}
                        </p>
                    </div>
                </>
            )}
        </div>

      </CardContent>
    </Card>
  );
}
