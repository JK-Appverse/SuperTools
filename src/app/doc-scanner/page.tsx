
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
import { Camera, RefreshCw, Loader2, AlertCircle, Upload, Plus, FileText, ArrowLeft } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

type Mode = "initial" | "camera" | "preview";

export default function DocScannerPage() {
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [scannedImages, setScannedImages] = useState<string[]>([]);
  const [mode, setMode] = useState<Mode>("initial");
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Cleanup object URLs on component unmount
    return () => {
      scannedImages.forEach(image => URL.revokeObjectURL(image));
    };
  }, [scannedImages]);
  
  const requestCamera = async () => {
    setMode("camera");
    if (hasCameraPermission === true) return;

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast({
        variant: 'destructive',
        title: 'Camera Not Supported',
        description: 'Your browser does not support camera access.',
      });
      setHasCameraPermission(false);
      setMode("initial");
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
        description: "Please enable camera permissions in your browser settings.",
      });
      setMode("initial");
    }
  };
  
  const stopCameraStream = () => {
     if(videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
    }
  }

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (context) {
      context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      const imageDataUrl = canvas.toDataURL("image/jpeg", 0.9);
      setScannedImages(prev => [...prev, imageDataUrl]);
      setMode("preview");
      stopCameraStream();
    }
  };
  
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          variant: "destructive",
          title: "Invalid File Type",
          description: "Please select an image file.",
        });
        return;
      }
      const imageUrl = URL.createObjectURL(file);
      setScannedImages(prev => [...prev, imageUrl]);
      setMode("preview");
    }
  };

  const renderInitialView = () => (
    <div className="space-y-4 text-center">
      <Button onClick={requestCamera} size="lg" className="w-full">
        <Camera className="mr-2" /> Use Camera
      </Button>
      <Button onClick={() => fileInputRef.current?.click()} size="lg" variant="secondary" className="w-full">
        <Upload className="mr-2" /> Upload from Gallery
      </Button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        className="hidden"
        accept="image/*"
      />
    </div>
  );

  const renderCameraView = () => {
    if (hasCameraPermission === null) {
      return (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </div>
      );
    }
    if (hasCameraPermission === false) {
      return (
         <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Camera Access Required</AlertTitle>
          <AlertDescription>
            You denied camera access. Please enable it in your settings or go back to upload from gallery.
            <Button variant="link" onClick={() => setMode('initial')}>Go Back</Button>
          </AlertDescription>
        </Alert>
      )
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
        <div className="flex flex-col sm:flex-row items-center gap-2">
            <Button onClick={() => { stopCameraStream(); setMode('initial');}} variant="outline">
                <ArrowLeft className="h-5 w-5 mr-2"/> Back
            </Button>
            <Button onClick={handleCapture} className="w-full">
              <Camera className="mr-2 h-4 w-4" />
              Capture Document
            </Button>
        </div>
      </div>
    );
  };
  
  const renderPreviewView = () => (
    <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {scannedImages.map((img, index) => (
                <div key={index} className="relative aspect-square border rounded-md overflow-hidden">
                    <Image src={img} alt={`Scanned image ${index + 1}`} layout="fill" objectFit="cover" />
                </div>
            ))}
             <Button variant="outline" className="aspect-square flex-col h-auto" disabled>
                <Plus className="w-8 h-8 text-muted-foreground"/>
                <span className="text-muted-foreground mt-2">Add More</span>
             </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button onClick={() => setMode("initial")} variant="secondary">
                <ArrowLeft className="mr-2 h-4 w-4"/> Back
            </Button>
            <Button disabled>
                <FileText className="mr-2 h-4 w-4"/> Generate PDF
            </Button>
        </div>
    </div>
  );

  return (
    <>
      <Card className="w-full max-w-lg mx-auto">
        <CardHeader>
          <CardTitle>Doc Scanner</CardTitle>
          <CardDescription>
            {mode === 'initial' && "Choose how to add your document."}
            {mode === 'camera' && "Position your document and capture the image."}
            {mode === 'preview' && `You have scanned ${scannedImages.length} page(s). Add more or generate a PDF.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {mode === 'initial' && renderInitialView()}
          {mode === 'camera' && renderCameraView()}
          {mode === 'preview' && renderPreviewView()}
        </CardContent>
        <CardFooter>
            <p className="text-xs text-muted-foreground text-center w-full">Auto-enhancements and PDF generation coming soon!</p>
        </CardFooter>
      </Card>
      <canvas ref={canvasRef} className="hidden"></canvas>
    </>
  );
}
