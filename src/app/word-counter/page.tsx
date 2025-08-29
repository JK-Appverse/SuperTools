
"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Pilcrow } from "lucide-react";

export default function WordCounterPage() {
  const [text, setText] = useState("Hello world! This is an example to count words and characters.");

  const stats = useMemo(() => {
    const trimmedText = text.trim();
    const words = trimmedText ? trimmedText.split(/\s+/).length : 0;
    const characters = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    return { words, characters, charsNoSpaces };
  }, [text]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Pilcrow/> Word & Character Counter</CardTitle>
        <CardDescription>
          Paste your text below to get word and character counts.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="h-64 text-base"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-muted rounded-lg">
                <p className="text-3xl font-bold text-primary">{stats.words}</p>
                <p className="text-muted-foreground">Words</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
                <p className="text-3xl font-bold text-primary">{stats.characters}</p>
                <p className="text-muted-foreground">Characters</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
                <p className="text-3xl font-bold text-primary">{stats.charsNoSpaces}</p>
                <p className="text-muted-foreground">Characters (No Spaces)</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
