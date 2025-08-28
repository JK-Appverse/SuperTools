
"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link2, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type SavedLink = {
  id: string;
  name: string;
  url: string;
  timestamp: number;
};

const getInitialLinks = (): SavedLink[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const savedLinks = localStorage.getItem("savedLinks");
    return savedLinks ? JSON.parse(savedLinks) : [];
  } catch (error) {
    console.error("Failed to load links from localStorage", error);
    return [];
  }
};

export default function LinkSaverPage() {
  const [links, setLinks] = useState<SavedLink[]>(getInitialLinks);
  const [linkName, setLinkName] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem("savedLinks", JSON.stringify(links));
    } catch (error) {
      console.error("Failed to save links to localStorage", error);
    }
  }, [links]);

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSaveLink = () => {
    if (linkName.trim() && isValidUrl(linkUrl)) {
      const newLink: SavedLink = {
        id: crypto.randomUUID(),
        name: linkName.trim(),
        url: linkUrl,
        timestamp: Date.now(),
      };
      setLinks((prev) => [newLink, ...prev]);
      setLinkName("");
      setLinkUrl("");
      toast({
        title: "Link Saved",
        description: "Your link has been successfully saved.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Input",
        description: "Please enter a valid name and URL.",
      });
    }
  };

  const handleDeleteLink = (id: string) => {
    setLinks((prev) => prev.filter((link) => link.id !== id));
    toast({
      title: "Link Deleted",
      description: "Your link has been removed.",
    });
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Link2 className="w-6 h-6" /> Link Saver
        </CardTitle>
        <CardDescription>
          Save important links with a name for easy access. Saved in your browser.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <Input
            value={linkName}
            onChange={(e) => setLinkName(e.target.value)}
            placeholder="Link Name (e.g., Google)"
          />
          <Input
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder="URL (e.g., https://google.com)"
            onKeyDown={(e) => e.key === "Enter" && handleSaveLink()}
          />
          <Button onClick={handleSaveLink} className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" /> Save Link
          </Button>
        </div>

        <h3 className="text-lg font-semibold mb-4">Saved Links</h3>
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
          {links.length > 0 ? (
            links.map((link) => (
              <div
                key={link.id}
                className="flex items-center gap-4 p-3 bg-muted rounded-lg"
              >
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {link.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-grow overflow-hidden">
                  <p className="font-semibold truncate">{link.name}</p>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-500 hover:underline truncate block"
                  >
                    {link.url}
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(new Date(link.timestamp), "PPpp")}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteLink(link.id)}
                  aria-label="Delete link"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">
              You haven't saved any links yet.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
