"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Braces } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function JsonFormatterPage() {
  const [inputJson, setInputJson] = useState("");
  const [formattedJson, setFormattedJson] = useState("");
  const [error, setError] = useState("");
  const { toast } = useToast();

  const formatJson = () => {
    try {
      const parsed = JSON.parse(inputJson);
      setFormattedJson(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (e) {
      if (e instanceof Error) {
        setError(`Invalid JSON: ${e.message}`);
      } else {
        setError("An unknown error occurred while parsing JSON.");
      }
      setFormattedJson("");
    }
  };

  const copyToClipboard = () => {
    if (formattedJson) {
      navigator.clipboard.writeText(formattedJson);
      toast({
        title: "Formatted JSON copied!",
      });
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>JSON Formatter</CardTitle>
        <CardDescription>
          Format and validate your JSON data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Textarea
            value={inputJson}
            onChange={(e) => setInputJson(e.target.value)}
            placeholder="Paste your JSON here..."
            className="h-80 font-mono"
          />
          <div className="relative">
            <Textarea
              value={formattedJson}
              readOnly
              placeholder="Formatted JSON will appear here..."
              className="h-80 font-mono bg-muted"
            />
            {formattedJson && (
              <Button onClick={copyToClipboard} variant="ghost" size="icon" className="absolute top-2 right-2">
                <Copy className="h-4 w-4"/>
              </Button>
            )}
          </div>
        </div>
        
        <Button onClick={formatJson} className="w-full">
            <Braces className="mr-2 h-4 w-4" />
            Format JSON
        </Button>
        
        {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
        )}
      </CardContent>
    </Card>
  );
}
