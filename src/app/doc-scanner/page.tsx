"use client";

import { useState, useEffect, useRef } from "react";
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
import { useToast } from "@/hooks/use-toast";
import { Camera, RefreshCw, Loader2, AlertCircle, Download, Share2 } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

export default function DocScannerPage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        setHasCameraPermission(false);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" }
        });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description:
            "Please enable camera permissions in your browser settings to use this app.",
        });
      }
    };

    getCameraPermission();
    
    // Cleanup function
    return () => {
        if(videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    setIsProcessing(true);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (context) {
      // Draw image from video
      context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      
      const imageDataUrl = canvas.toDataURL("image/jpeg", 0.9); // High quality jpeg
      setCapturedImage(imageDataUrl);
    }
    
    toast({
        title: "Image Captured!",
        description: "Review your image below."
    })
    setIsProcessing(false);
  };
  
  const handleRetake = () => {
      setCapturedImage(null);
  }

  const renderContent = () => {
    if (hasCameraPermission === null) {
      return (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </div>
      );
    }

    if (!hasCameraPermission) {
      return (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Camera Access Required</AlertTitle>
          <AlertDescription>
            This tool needs camera access to function. Please enable it in your browser settings and refresh the page.
          </AlertDescription>
        </Alert>
      );
    }

    if (capturedImage) {
      return (
        <div className="space-y-4">
            <h3 className="text-center font-semibold">Captured Image</h3>
            <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden border">
                 <Image src={capturedImage} alt="Captured document" layout="fill" objectFit="contain" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <Button onClick={handleRetake} variant="outline"><RefreshCw className="mr-2 h-4 w-4"/> Retake</Button>
                <Button disabled><Download className="mr-2 h-4 w-4"/> Download PDF</Button>
                <Button disabled><Share2 className="mr-2 h-4 w-4"/> Share</Button>
            </div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-muted">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />
        </div>
        <Button onClick={handleCapture} className="w-full" disabled={isProcessing}>
          <Camera className="mr-2 h-4 w-4" />
          {isProcessing ? "Capturing..." : "Capture Document"}
        </Button>
      </div>
    );
  };

  return (
    <>
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Document Scanner</CardTitle>
        <CardDescription>
          Capture images of your documents to create a PDF.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
      <CardFooter>
          <p className="text-xs text-muted-foreground text-center w-full">This is the first version of the scanner. Multi-page PDF creation and auto-enhancements are coming soon!</p>
      </CardFooter>
    </Card>
    <canvas ref={canvasRef} className="hidden"></canvas>
    </>
  );
}