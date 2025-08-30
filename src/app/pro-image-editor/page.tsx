"use client";

import { useState, useMemo } from "react";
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
import { FileUp, FileDown, Loader2, Sparkles, Wand2, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { enhanceImage } from "@/ai/flows/enhance-image";

export default function ProImageEditorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancedImageUri, setEnhancedImageUri] = useState<string | null>(null);
  const { toast } = useToast();

  const originalImageUri = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setEnhancedImageUri(null);
    }
  };

  const handleEnhance = async () => {
    if (!file) return;

    setIsEnhancing(true);
    setEnhancedImageUri(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const base64Image = reader.result as string;
        const result = await enhanceImage({ imageUri: base64Image });
        setEnhancedImageUri(result.enhancedImageUri);
        toast({
          title: "Success!",
          description: "Your image has been enhanced.",
        });
      } catch (error) {
        console.error("Image enhancement failed:", error);
        toast({
          variant: "destructive",
          title: "Enhancement Failed",
          description: "Something went wrong. Please try another image.",
        });
      } finally {
        setIsEnhancing(false);
      }
    };
  };
  
  const handleDownload = () => {
    if(enhancedImageUri) {
        const link = document.createElement('a');
        link.href = enhancedImageUri;
        link.download = `edited-${file?.name}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };
  
  const reset = () => {
    setFile(null);
    setEnhancedImageUri(null);
    setIsEnhancing(false);
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Edit /> Pro Image Editor</CardTitle>
        <CardDescription>
          Enhance, filter, crop, and edit your images with powerful tools.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!originalImageUri && (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 text-center">
            <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="mb-2 text-muted-foreground">Upload an image to start editing</p>
            <Input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
            <Button asChild variant="outline">
              <label htmlFor="file-upload">Browse Image</label>
            </Button>
          </div>
        )}

        {originalImageUri && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h3 className="font-semibold mb-2 text-center">Original</h3>
                    <div className="relative w-full aspect-square rounded-lg overflow-hidden border">
                        <Image src={originalImageUri} alt="Original" layout="fill" objectFit="contain" />
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold mb-2 text-center">Edited</h3>
                    <div className="relative w-full aspect-square rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
                        {isEnhancing && <Loader2 className="w-8 h-8 animate-spin text-primary" />}
                        {enhancedImageUri && <Image src={enhancedImageUri} alt="Enhanced" layout="fill" objectFit="contain" />}
                        {!isEnhancing && !enhancedImageUri && <Wand2 className="w-12 h-12 text-muted-foreground/50" />}
                    </div>
                </div>
            </div>
        )}

        {originalImageUri && !isEnhancing && !enhancedImageUri && (
            <Button onClick={handleEnhance} className="w-full" disabled={isEnhancing}>
                <Sparkles className="mr-2 h-4 w-4" />
                {isEnhancing ? 'Enhancing...' : 'Enhance Image with AI'}
            </Button>
        )}
        
        {enhancedImageUri && (
            <div className="flex flex-col sm:flex-row gap-2">
                <Button onClick={handleDownload} className="w-full">
                    <FileDown className="mr-2 h-4 w-4" />
                    Download Edited Image
                </Button>
                <Button onClick={reset} className="w-full" variant="outline">
                    Edit Another Image
                </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
