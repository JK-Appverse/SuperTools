"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function MarkdownPreviewerPage() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Markdown Previewer</CardTitle>
        <CardDescription>
          Write and preview Markdown in real-time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Markdown Previewer functionality coming soon!</p>
      </CardContent>
    </Card>
  );
}
