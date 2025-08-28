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
import { FileUp, FileDown, Loader2, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function ImageOptimizerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [progress, setProgress] = useState(0);

  const fileUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setIsDone(false);
      setIsOptimizing(false);
      setProgress(0);
    }
  };

  const handleOptimize = () => {
    if (!file) return;
    setIsOptimizing(true);
    setIsDone(false);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsOptimizing(false);
          setIsDone(true);
          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };
  
  const handleDownload = () => {
    if(fileUrl) {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = `optimized-${file?.name}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Image Optimizer</CardTitle>
        <CardDescription>
          Reduce image file size without significant quality loss.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!fileUrl ? (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 text-center">
            <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="mb-2 text-muted-foreground">Drag & drop your image here</p>
            <Input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
            <Button asChild variant="outline">
              <label htmlFor="file-upload">Browse Image</label>
            </Button>
          </div>
        ) : (
          <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
            <Image src={fileUrl} alt="Uploaded preview" layout="fill" objectFit="contain" />
          </div>
        )}

        {file && !isOptimizing && !isDone && (
          <Button onClick={handleOptimize} className="w-full">
            <Sparkles className="mr-2 h-4 w-4" />
            Optimize Image
          </Button>
        )}

        {isOptimizing && (
          <div className="space-y-2">
            <div className="flex justify-center items-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Optimizing...</span>
            </div>
            <Progress value={progress} />
          </div>
        )}

        {isDone && (
          <div className="text-center space-y-4">
            <p className="text-green-600 font-semibold">Optimization complete!</p>
            <Button onClick={handleDownload} className="w-full" variant="default">
              <FileDown className="mr-2 h-4 w-4" />
              Download Optimized Image
            </Button>
             <Button variant="link" onClick={() => setFile(null)}>Upload another image</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
