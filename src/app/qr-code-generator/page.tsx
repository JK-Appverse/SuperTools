
"use client";

import { useState, useEffect } from "react";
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
import { Download, QrCode } from "lucide-react";

export default function QrCodeGeneratorPage() {
  const [text, setText] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const generateQrCode = () => {
    if (text) {
      setQrCodeUrl(
        `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
          text
        )}`
      );
    } else {
      setQrCodeUrl("");
    }
  };
  
  const handleDownload = async () => {
    if(qrCodeUrl) {
      try {
        const response = await fetch(qrCodeUrl);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Failed to download QR code", error);
      }
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>QR Code Generator</CardTitle>
        <CardDescription>
          Create QR codes for URLs, text, and more.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or URL"
            onKeyDown={(e) => e.key === 'Enter' && generateQrCode()}
          />
          <Button onClick={generateQrCode}>
            <QrCode className="mr-2 h-4 w-4" /> Generate
          </Button>
        </div>

        {isClient && qrCodeUrl && (
          <div className="flex flex-col items-center gap-4 p-8 bg-muted rounded-lg">
            <Image
              src={qrCodeUrl}
              alt="Generated QR Code"
              width={250}
              height={250}
              className="rounded-md border"
            />
            <Button onClick={handleDownload} variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download QR Code
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
