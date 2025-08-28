"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function QrCodeGeneratorPage() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>QR Code Generator</CardTitle>
        <CardDescription>
          Create QR codes for URLs, text, and more.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>QR Code Generator functionality coming soon!</p>
      </CardContent>
    </Card>
  );
}
