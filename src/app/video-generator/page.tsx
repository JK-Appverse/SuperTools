'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Video, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateVideo } from '@/ai/flows/video-generator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, AlertCircle } from 'lucide-react';

export default function VideoGeneratorPage() {
  const [prompt, setPrompt] = useState('');
  const [videoDataUri, setVideoDataUri] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) {
      toast({
        variant: 'destructive',
        title: 'Prompt Required',
        description: 'Please enter a prompt to generate a video.',
      });
      return;
    }

    setIsGenerating(true);
    setVideoDataUri(null);
    setError(null);

    try {
      const result = await generateVideo({ prompt });
      setVideoDataUri(result.videoDataUri);
      toast({
        title: 'Success!',
        description: 'Your video has been generated.',
      });
    } catch (e: any) {
      console.error('Video generation failed:', e);
      // Check for billing-related error message
      if (e.message?.includes('billing')) {
         setError('Video generation requires a Google Cloud Platform account with billing enabled.');
      } else {
         setError('An unexpected error occurred. This can happen due to high demand. Please try again later.');
      }
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: error || 'An unexpected error occurred.',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>AI Text-to-Video Generator</CardTitle>
        <CardDescription>
          Create stunning videos from text descriptions using AI.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A majestic dragon soaring over a mystical forest at dawn."
            className="h-24"
            disabled={isGenerating}
          />
          <Button
            onClick={handleGenerateVideo}
            className="w-full"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Video (this can take up to a minute)...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate Video
              </>
            )}
          </Button>
        </div>
        
        {error && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                    {error}
                </AlertDescription>
            </Alert>
        )}

        <div className="relative w-full aspect-video rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
          {isGenerating ? (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p>AI is working its magic...</p>
            </div>
          ) : videoDataUri ? (
            <video
              src={videoDataUri}
              controls
              autoPlay
              loop
              className="w-full h-full object-contain"
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Video className="w-12 h-12" />
              <p>Your generated video will appear here.</p>
            </div>
          )}
        </div>
        <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>Billing Required</AlertTitle>
            <AlertDescription>
                The AI video generation model (Veo) is an advanced feature that requires a Google Cloud Platform account with billing enabled to use.
            </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
