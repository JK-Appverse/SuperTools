"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function PasswordGeneratorPage() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Password Generator</CardTitle>
        <CardDescription>
          Generate strong, secure, and random passwords.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Password Generator functionality coming soon!</p>
      </CardContent>
    </Card>
  );
}
