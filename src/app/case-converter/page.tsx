
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Trash2, CaseSensitive } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CaseConverterPage() {
  const [text, setText] = useState("Hello World! This is an example sentence.");
  const { toast } = useToast();
  
  const toSentenceCase = () => setText(text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase()));
  const toLowerCase = () => setText(text.toLowerCase());
  const toUpperCase = () => setText(text.toUpperCase());
  const toCapitalizedCase = () => setText(text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()));
  const toAlternatingCase = () => setText(text.split('').map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join(''));

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied to clipboard!" });
  };
  
  const clearText = () => setText("");

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><CaseSensitive/> Case Converter</CardTitle>
        <CardDescription>
          Easily convert text between different letter cases.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="h-48 text-base"
        />
        <div className="flex flex-wrap gap-2">
          <Button onClick={toSentenceCase} variant="outline">Sentence case</Button>
          <Button onClick={toLowerCase} variant="outline">lower case</Button>
          <Button onClick={toUpperCase} variant="outline">UPPER CASE</Button>
          <Button onClick={toCapitalizedCase} variant="outline">Capitalized Case</Button>
          <Button onClick={toAlternatingCase} variant="outline">aLtErNaTiNg cAsE</Button>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={copyToClipboard} className="flex-grow"><Copy className="mr-2"/> Copy</Button>
            <Button onClick={clearText} variant="destructive" className="flex-grow"><Trash2 className="mr-2"/> Clear</Button>
        </div>
      </CardContent>
    </Card>
  );
}
