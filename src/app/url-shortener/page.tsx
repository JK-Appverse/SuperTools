
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link2, Copy, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function UrlShortenerPage() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleShorten = () => {
    if (!longUrl || !longUrl.startsWith("http")) {
      toast({ variant: "destructive", title: "Invalid URL", description: "Please enter a valid URL starting with http or https." });
      return;
    }
    setIsLoading(true);
    setShortUrl("");

    // This is a mock API call.
    setTimeout(() => {
      const randomString = Math.random().toString(36).substring(2, 8);
      setShortUrl(`https://short.ly/${randomString}`);
      setIsLoading(false);
    }, 1000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    toast({ title: "Copied to clipboard!" });
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Link2/> URL Shortener</CardTitle>
        <CardDescription>
          Enter a long URL to make it short and easy to share. (This is a UI mockup)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            placeholder="https://example.com/very/long/url/to-shorten"
            disabled={isLoading}
          />
          <Button onClick={handleShorten} disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? <Loader2 className="animate-spin mr-2"/> : null}
            Shorten
          </Button>
        </div>
        {shortUrl && (
            <div className="pt-4 border-t">
                 <Label htmlFor="short-url">Your short URL:</Label>
                 <div className="flex gap-2 mt-1">
                    <Input id="short-url" value={shortUrl} readOnly className="font-mono"/>
                    <Button onClick={copyToClipboard} variant="outline"><Copy className="mr-2"/> Copy</Button>
                 </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
