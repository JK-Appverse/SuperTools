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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { BookText, Plus, Trash2 } from "lucide-react";

type DiaryEntry = {
  id: string;
  content: string;
  timestamp: number;
};

const getInitialEntries = (): DiaryEntry[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const savedEntries = localStorage.getItem("diaryEntries");
    return savedEntries ? JSON.parse(savedEntries) : [];
  } catch (error) {
    console.error("Failed to load diary entries from localStorage", error);
    return [];
  }
};

export default function DailyDiaryPage() {
  const [entries, setEntries] = useState<DiaryEntry[]>(getInitialEntries);
  const [newEntryContent, setNewEntryContent] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem("diaryEntries", JSON.stringify(entries));
    } catch (error)      {
      console.error("Failed to save diary entries to localStorage", error);
    }
  }, [entries]);

  const handleSaveEntry = () => {
    if (newEntryContent.trim()) {
      const newEntry: DiaryEntry = {
        id: crypto.randomUUID(),
        content: newEntryContent.trim(),
        timestamp: Date.now(),
      };
      setEntries((prev) => [newEntry, ...prev]);
      setNewEntryContent("");
      toast({
        title: "Entry Saved",
        description: "Your diary entry has been successfully saved.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Empty Entry",
        description: "Please write something before saving.",
      });
    }
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
    toast({
        title: "Entry Deleted",
        description: "Your diary entry has been removed.",
    });
  };
  
  const sortedEntries = entries.sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookText className="w-6 h-6" /> Your Daily Diary
          </CardTitle>
          <CardDescription>
            Write down your thoughts and memories. They're saved automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              value={newEntryContent}
              onChange={(e) => setNewEntryContent(e.target.value)}
              placeholder="What's on your mind today?"
              className="h-40 text-base"
            />
            <Button onClick={handleSaveEntry} className="w-full">
              <Plus className="mr-2 h-4 w-4" /> Save Today's Entry
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Past Entries</CardTitle>
          <CardDescription>Review your saved entries below.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
              {sortedEntries.length > 0 ? (
                sortedEntries.map((entry) => (
                  <div key={entry.id} className="p-4 bg-muted rounded-lg relative group">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-sm">{format(new Date(entry.timestamp), "eeee, MMMM d, yyyy")}</p>
                        <p className="text-xs text-muted-foreground">{format(new Date(entry.timestamp), "p")}</p>
                      </div>
                       <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDeleteEntry(entry.id)} 
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Delete entry"
                        >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                    <p className="mt-2 text-sm whitespace-pre-wrap">{entry.content}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  You haven't written any entries yet.
                </p>
              )}
            </div>
        </CardContent>
      </Card>
    </div>
  );
}