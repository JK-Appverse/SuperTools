"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUp, FileDown, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function WordToPdfPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
      setIsDone(false);
      setIsConverting(false);
      setProgress(0);
    }
  };

  const handleConvert = () => {
    if (!file) return;
    setIsConverting(true);
    setIsDone(false);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsConverting(false);
          setIsDone(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };
  
  const handleDownload = () => {
    // This is a placeholder for actual download logic
    alert("Download functionality would be implemented here.");
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle>Word to PDF Converter</CardTitle>
        <CardDescription>
          Upload your .docx file and convert it to a PDF in seconds.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 text-center">
          <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
          <p className="mb-2 text-muted-foreground">
            {file ? file.name : "Drag & drop your file here"}
          </p>
          <Input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".doc,.docx"/>
          <Button asChild variant="outline">
            <label htmlFor="file-upload">Browse File</label>
          </Button>
        </div>

        {file && !isConverting && !isDone && (
          <Button onClick={handleConvert} className="w-full">
            Convert to PDF
          </Button>
        )}

        {isConverting && (
          <div className="space-y-2">
            <div className="flex justify-center items-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Converting...</span>
            </div>
            <Progress value={progress} />
          </div>
        )}

        {isDone && (
          <Button onClick={handleDownload} className="w-full" variant="secondary">
            <FileDown className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
