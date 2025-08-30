
"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUp, FileDown, Loader2, Sparkles, Wand2, Edit, Trash2, SlidersHorizontal, Camera, Crop } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { enhanceImage } from "@/ai/flows/enhance-image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function ProImageEditorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [editedImageUri, setEditedImageUri] = useState<string | null>(null);
  const { toast } = useToast();

  const originalImageUri = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setEditedImageUri(null);
    }
  };

  const handleEnhance = async () => {
    if (!originalImageUri) return;

    setIsProcessing(true);
    try {
      const result = await enhanceImage({ imageUri: originalImageUri });
      setEditedImageUri(result.enhancedImageUri);
      toast({
        title: "Success!",
        description: "Your image has been enhanced with AI.",
      });
    } catch (error) {
      console.error("Image enhancement failed:", error);
      toast({
        variant: "destructive",
        title: "Enhancement Failed",
        description: "Something went wrong. Please try another image.",
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleDownload = () => {
    const uriToDownload = editedImageUri || originalImageUri;
    if(uriToDownload) {
        const link = document.createElement('a');
        link.href = uriToDownload;
        link.download = `edited-${file?.name || 'image.png'}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };
  
  const reset = () => {
    setFile(null);
    setEditedImageUri(null);
    setIsProcessing(false);
    if (originalImageUri) {
      URL.revokeObjectURL(originalImageUri);
    }
  };

  return (
    <Card className="max-w-5xl mx-auto">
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
          <div className="space-y-4">
            <div className="relative w-full h-[50vh] rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
              {isProcessing && <Loader2 className="w-8 h-8 animate-spin text-primary absolute z-10" />}
              <Image 
                src={editedImageUri || originalImageUri} 
                alt="Image Preview" 
                layout="fill" 
                objectFit="contain" 
                className={isProcessing ? 'opacity-50' : ''}
              />
            </div>
            
            <Tabs defaultValue="enhance" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="enhance"><Wand2 className="mr-2"/>Enhance</TabsTrigger>
                <TabsTrigger value="filters" disabled><Camera className="mr-2"/>Filters</TabsTrigger>
                <TabsTrigger value="adjust" disabled><SlidersHorizontal className="mr-2"/>Adjust</TabsTrigger>
                <TabsTrigger value="crop" disabled><Crop className="mr-2"/>Crop</TabsTrigger>
              </TabsList>
              
              <TabsContent value="enhance" className="mt-4 p-4 border rounded-lg">
                <div className="flex flex-col items-center space-y-4">
                  <p className="text-sm text-muted-foreground">Use AI to automatically improve image quality, sharpness, and colors.</p>
                  <Button onClick={handleEnhance} disabled={isProcessing}>
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                    Enhance with AI
                  </Button>
                </div>
              </TabsContent>
               <TabsContent value="filters" className="mt-4 text-center text-muted-foreground">Coming Soon!</TabsContent>
               <TabsContent value="adjust" className="mt-4 text-center text-muted-foreground">Coming Soon!</TabsContent>
               <TabsContent value="crop" className="mt-4 text-center text-muted-foreground">Coming Soon!</TabsContent>

            </Tabs>
          </div>
        )}
      </CardContent>
      {originalImageUri && (
        <CardFooter className="flex-col sm:flex-row gap-2 pt-6 border-t">
          <Button onClick={reset} variant="destructive" className="w-full">
            <Trash2 className="mr-2 h-4 w-4" />
            Remove Image
          </Button>
          <Button onClick={handleDownload} className="w-full">
              <FileDown className="mr-2 h-4 w-4" />
              Download Image
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

