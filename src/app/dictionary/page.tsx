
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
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
import { Badge } from "@/components/ui/badge";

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
      if (response.definition.english.toLowerCase().includes('not found')) {
         toast({
            variant: "destructive",
            title: "Word not found",
            description: `Could not find a definition for "${response.word}".`,
         });
         setResult(null);
      } else {
        setResult(response);
      }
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
            Get definitions, translations, synonyms, antonyms, and more for any English word.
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
                    <div>
                        <CardTitle className="text-4xl capitalize">{result.word}</CardTitle>
                        <CardDescription className="italic">{result.partOfSpeech}</CardDescription>
                    </div>
                    <Button onClick={handleListen} variant="outline" size="icon" disabled={isListening}>
                      {isListening ? <Loader2 className="h-5 w-5 animate-spin" /> : <Volume2 className="h-5 w-5" />}
                      <span className="sr-only">Listen to pronunciation</span>
                    </Button>
                </div>
                 {audioDataUri && (
                    <div className="pt-2">
                        <audio controls autoPlay src={audioDataUri} className="w-full h-10">
                        Your browser does not support the audio element.
                        </audio>
                    </div>
                )}
            </CardHeader>
            <CardContent className="space-y-4">
                 <Tabs defaultValue="definition" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="definition">Definition</TabsTrigger>
                        <TabsTrigger value="details">Synonyms/Antonyms</TabsTrigger>
                    </TabsList>
                    <TabsContent value="definition" className="mt-4 space-y-4">
                       <div>
                            <h3 className="font-semibold mb-1 text-lg">English Definition</h3>
                            <p>{result.definition.english}</p>
                        </div>
                        <Separator/>
                        <div>
                            <h3 className="font-semibold mb-1 text-lg">Hindi Definition (अनुवाद)</h3>
                            <p>{result.definition.hindi}</p>
                        </div>
                        <Separator/>
                        <div>
                            <h3 className="font-semibold mb-1 text-lg">Hindi Meaning (अर्थ)</h3>
                            <p className="text-xl font-bold text-primary">{result.hindiMeaning}</p>
                        </div>
                         <Separator/>
                        <div>
                            <h3 className="font-semibold mb-1 text-lg">Example Sentence</h3>
                            <p className="italic">"{result.example}"</p>
                        </div>
                    </TabsContent>
                    <TabsContent value="details" className="mt-4 space-y-4">
                        <div>
                            <h3 className="font-semibold mb-2 text-lg">Synonyms (समानार्थी)</h3>
                            <div className="flex flex-wrap gap-2">
                                {result.synonyms.map(s => <Badge key={s} variant="secondary">{s}</Badge>)}
                            </div>
                        </div>
                        <Separator/>
                         <div>
                            <h3 className="font-semibold mb-2 text-lg">Antonyms (विलोम)</h3>
                            <div className="flex flex-wrap gap-2">
                                {result.antonyms.map(s => <Badge key={s} variant="outline">{s}</Badge>)}
                            </div>
                        </div>
                    </TabsContent>
                 </Tabs>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
