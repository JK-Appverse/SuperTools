
"use client";

import { useState, useMemo, useRef } from "react";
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
import { FileUp, FileDown, Loader2, Sparkles, Wand2, Camera, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { enhanceImage } from "@/ai/flows/enhance-image";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function DocScannerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancedImageUri, setEnhancedImageUri] = useState<string | null>(null);
  const { toast } = useToast();
  const [mode, setMode] = useState<'upload' | 'camera'>('upload');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const originalImageUri = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file]
  );
  
  const getCameraPermission = async () => {
      if (hasCameraPermission) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({video: { facingMode: 'environment' }});
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }
    };
    
  const handleModeChange = (newMode: 'upload' | 'camera') => {
    reset();
    setMode(newMode);
    if(newMode === 'camera') {
        getCameraPermission();
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setEnhancedImageUri(null);
    }
  };
  
  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        canvas.toBlob((blob) => {
            if(blob) {
                setFile(new File([blob], "capture.jpg", { type: "image/jpeg" }));
            }
        }, 'image/jpeg');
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
        const result = await enhanceImage({ imageUri: base64Image, isDocument: true });
        setEnhancedImageUri(result.enhancedImageUri);
        toast({
          title: "Success!",
          description: "Your document has been enhanced.",
        });
      } catch (error) {
        console.error("Document enhancement failed:", error);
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
        link.download = `enhanced-${file?.name || 'document'}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };
  
  const reset = () => {
    setFile(null);
    setEnhancedImageUri(null);
    setIsEnhancing(false);
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>AI Document Scanner</CardTitle>
        <CardDescription>
          Scan documents using your camera or upload an image to enhance and crop it with AI.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
      
        <div className="flex justify-center gap-2">
            <Button variant={mode === 'upload' ? 'default' : 'outline'} onClick={() => handleModeChange('upload')}>
                <Upload className="mr-2 h-4 w-4"/> Upload
            </Button>
            <Button variant={mode === 'camera' ? 'default' : 'outline'} onClick={() => handleModeChange('camera')}>
                <Camera className="mr-2 h-4 w-4"/> Use Camera
            </Button>
        </div>

        {!originalImageUri && mode === 'upload' && (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 text-center">
            <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="mb-2 text-muted-foreground">Upload a document image to enhance</p>
            <Input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
            <Button asChild variant="outline">
              <label htmlFor="file-upload">Browse Image</label>
            </Button>
          </div>
        )}
        
        {!originalImageUri && mode === 'camera' && (
            <div className="space-y-4">
                <div className="relative w-full aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    <canvas ref={canvasRef} className="hidden" />
                    {hasCameraPermission === false && (
                         <div className="absolute inset-0 flex items-center justify-center p-4">
                             <Alert variant="destructive">
                                  <AlertTitle>Camera Access Required</AlertTitle>
                                  <AlertDescription>
                                    Please allow camera access to use this feature.
                                  </AlertDescription>
                              </Alert>
                         </div>
                    )}
                </div>
                <Button onClick={handleCapture} disabled={!hasCameraPermission} className="w-full">
                    <Camera className="mr-2 h-4 w-4" />
                    Capture Document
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
                    <h3 className="font-semibold mb-2 text-center">Enhanced</h3>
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
                {isEnhancing ? 'Enhancing...' : 'Enhance Document with AI'}
            </Button>
        )}
        
        {enhancedImageUri && (
            <div className="flex flex-col sm:flex-row gap-2">
                <Button onClick={handleDownload} className="w-full">
                    <FileDown className="mr-2 h-4 w-4" />
                    Download Enhanced Image
                </Button>
                <Button onClick={reset} className="w-full" variant="outline">
                    Scan Another Document
                </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
