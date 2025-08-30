
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Loader2,
  Search,
  BookA,
  Volume2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { getDefinition } from "@/ai/flows/dictionary";
import { DictionaryOutput } from "@/ai/flows/dictionary.schema";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { Separator } from "@/components/ui/separator";

export default function DictionaryPage() {
  const [word, setWord] = useState("");
  const [result, setResult] = useState<DictionaryOutput | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (!word.trim()) {
      toast({
        variant: "destructive",
        title: "Word Required",
        description: "Please enter a word to look up.",
      });
      return;
    }

    setIsSearching(true);
    setResult(null);
    setAudioDataUri(null);

    try {
      const response = await getDefinition({ word: word.trim() });
      setResult(response);
    } catch (error) {
      console.error("Failed to get definition:", error);
      toast({
        variant: "destructive",
        title: "Search Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSearching(false);
    }
  };
  
  const handleListen = async () => {
    if (!result?.word) return;

    setIsListening(true);
    setAudioDataUri(null);
    try {
      const response = await textToSpeech(result.word);
      setAudioDataUri(response.audioDataUri);
    } catch (error) {
      console.error("Text-to-speech failed:", error);
      toast({
        variant: "destructive",
        title: "Speech Failed",
        description: "Could not generate audio for the word.",
      });
    } finally {
      setIsListening(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookA className="w-6 h-6 text-primary" />
            AI-Powered Dictionary
          </CardTitle>
          <CardDescription>
            Look up any English word to get its definition, part of speech, and an example sentence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="Enter a word (e.g., 'serendipity')"
              disabled={isSearching}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button onClick={handleSearch} disabled={isSearching} className="w-auto">
              {isSearching ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Search className="mr-2 h-4 w-4" />
              )}
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {isSearching && (
        <Card className="flex items-center justify-center p-12 max-w-2xl mx-auto">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </Card>
      )}

      {result && (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="text-4xl capitalize">{result.word}</CardTitle>
                    <Button onClick={handleListen} variant="outline" size="icon" disabled={isListening}>
                      {isListening ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                      <span className="sr-only">Listen to pronunciation</span>
                    </Button>
                </div>
                 <CardDescription className="italic">{result.partOfSpeech}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 {audioDataUri && (
                    <div className="pt-2">
                        <audio controls autoPlay src={audioDataUri} className="w-full h-10">
                        Your browser does not support the audio element.
                        </audio>
                    </div>
                )}
                <div>
                    <h3 className="font-semibold mb-1">Definition</h3>
                    <p>{result.definition}</p>
                </div>
                 <Separator/>
                <div>
                    <h3 className="font-semibold mb-1">Example</h3>
                    <p className="italic">"{result.example}"</p>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
