"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { markdownToHtml } from "@/ai/flows/markdown-to-html";
import { Skeleton } from "@/components/ui/skeleton";

export default function MarkdownPreviewerPage() {
  const [markdown, setMarkdown] = useState("# Hello, Markdown!");
  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const convert = async () => {
        setLoading(true);
        const result = await markdownToHtml({ markdown });
        setHtml(result.html);
        setLoading(false);
    }
    
    const timeoutId = setTimeout(() => {
        if(markdown) convert();
        else {
            setHtml('');
            setLoading(false)
        };
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [markdown]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Markdown Previewer</CardTitle>
        <CardDescription>
          Write and preview Markdown in real-time.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Textarea
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          placeholder="Type your markdown here..."
          className="h-[60vh] font-mono"
        />
        <div className="h-[60vh] border rounded-md p-4 overflow-y-auto prose prose-sm max-w-none">
            {loading ? (
                <div className="space-y-4">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            ) : (
                <div dangerouslySetInnerHTML={{ __html: html }} />
            )}
        </div>
      </CardContent>
    </Card>
  );
}
