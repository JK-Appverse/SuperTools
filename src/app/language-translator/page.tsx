
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Languages, Copy, Volume2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { translateText } from "@/ai/flows/translate-text";
import { textToSpeech } from "@/ai/flows/text-to-speech";

const languages = [
    { value: 'English', label: 'English' },
    { value: 'Hindi', label: 'Hindi' },
    { value: 'Bengali', label: 'Bengali' },
    { value: 'Marathi', label: 'Marathi' },
    { value: 'Telugu', label: 'Telugu' },
    { value: 'Tamil', label: 'Tamil' },
    { value: 'Gujarati', label: 'Gujarati' },
    { value: 'Urdu', label: 'Urdu' },
    { value: 'Kannada', label: 'Kannada' },
    { value: 'Odia', label: 'Odia' },
    { value: 'Malayalam', label: 'Malayalam' },
    { value: 'Punjabi', label: 'Punjabi' },
    { value: 'Assamese', label: 'Assamese' },
    { value: 'Maithili', label: 'Maithili' },
    { value: 'Sanskrit', label: 'Sanskrit' },
    { value: 'Spanish', label: 'Spanish' },
    { value: 'French', label: 'French' },
    { value: 'German', label: 'German' },
    { value: 'Arabic', label: 'Arabic' },
    { value: 'Portuguese', label: 'Portuguese' },
    { value: 'Russian', label: 'Russian' },
    { value: 'Japanese', label: 'Japanese' },
    { value: 'Chinese (Simplified)', label: 'Chinese (Simplified)' },
];

export default function LanguageTranslatorPage() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("Hindi");
  const [isTranslating, setIsTranslating] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const { toast } = useToast();

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please enter some text to translate.",
      });
      return;
    }

    setIsTranslating(true);
    setTranslatedText("");
    setAudioDataUri(null);

    try {
      const result = await translateText({ text: inputText, targetLanguage });
      setTranslatedText(result.translatedText);
      toast({
        title: "Translation Successful!",
        description: `Text translated to ${targetLanguage}.`,
      });
    } catch (error) {
      console.error("Translation failed:", error);
      toast({
        variant: "destructive",
        title: "Translation Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (translatedText) {
      navigator.clipboard.writeText(translatedText);
      toast({
        title: "Copied!",
        description: "Translated text has been copied to your clipboard.",
      });
    }
  };

  const handleListen = async () => {
    if (!translatedText) return;

    setIsListening(true);
    setAudioDataUri(null);
    try {
      const result = await textToSpeech(translatedText);
      setAudioDataUri(result.audioDataUri);
    } catch (error) {
      console.error("Text-to-speech failed:", error);
      toast({
        variant: "destructive",
        title: "Speech Failed",
        description: "Could not generate audio for the translated text.",
      });
    } finally {
      setIsListening(false);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Language Translator</CardTitle>
        <CardDescription>
          Translate text into different languages using AI.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text to translate..."
            className="h-48"
            disabled={isTranslating}
          />
          <div className="relative">
            <Textarea
              value={translatedText}
              readOnly
              placeholder="Translation will appear here..."
              className="h-48 bg-muted pr-20"
            />
            {translatedText && (
              <div className="absolute top-2 right-2 flex flex-col gap-2">
                <Button onClick={handleCopyToClipboard} variant="ghost" size="icon" aria-label="Copy text">
                  <Copy className="h-4 w-4" />
                </Button>
                <Button onClick={handleListen} variant="ghost" size="icon" disabled={isListening} aria-label="Listen to text">
                  {isListening ? <Loader2 className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Select onValueChange={setTargetLanguage} defaultValue={targetLanguage} disabled={isTranslating}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button
            onClick={handleTranslate}
            className="w-full"
            disabled={isTranslating}
          >
            {isTranslating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Translating...
              </>
            ) : (
              <>
                <Languages className="mr-2 h-4 w-4" />
                Translate
              </>
            )}
          </Button>
        </div>
        {audioDataUri && (
          <div className="pt-2">
             <audio controls autoPlay src={audioDataUri} className="w-full">
              Your browser does not support the audio element.
            </audio>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
