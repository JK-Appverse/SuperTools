
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RefreshCw, SpellCheck, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const wordList = [
  "react", "nextjs", "tailwind", "genkit", "firebase", "studio", "component", "interface", "javascript", "typescript"
];

const scrambleWord = (word: string) => {
  const a = word.split("");
  const n = a.length;
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.join("");
};

const getNewWord = () => {
    const word = wordList[Math.floor(Math.random() * wordList.length)];
    const scrambled = scrambleWord(word);
    return { word, scrambled };
}

export default function WordScramblePage() {
  const [currentWord, setCurrentWord] = useState("");
  const [scrambledWord, setScrambledWord] = useState("");
  const [guess, setGuess] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const {word, scrambled} = getNewWord();
    setCurrentWord(word);
    setScrambledWord(scrambled);
  }, []);
  
  const handleGuess = () => {
      if(guess.toLowerCase() === currentWord.toLowerCase()){
          setIsCorrect(true);
          setScore(s => s + 1);
          toast({ title: "Correct!", description: "You unscrambled the word!" });
          setTimeout(nextWord, 1500);
      } else {
          setIsCorrect(false);
          toast({ variant: "destructive", title: "Incorrect!", description: "That's not the right word. Try again." });
      }
  }

  const nextWord = () => {
    const {word, scrambled} = getNewWord();
    setCurrentWord(word);
    setScrambledWord(scrambled);
    setGuess("");
    setIsCorrect(null);
  };
  
  const showHint = () => {
      toast({
          title: "Hint",
          description: `The word starts with '${currentWord[0]}' and has ${currentWord.length} letters.`
      });
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <SpellCheck /> Word Scramble
        </CardTitle>
        <CardDescription>
          Unscramble the letters to form a valid word.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-8 bg-muted text-center rounded-lg">
            <p className="text-4xl font-bold tracking-widest uppercase text-primary">{scrambledWord}</p>
        </div>

        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="guess">Your Answer</Label>
          <Input
            id="guess"
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGuess()}
            disabled={isCorrect === true}
            placeholder="Type your answer here"
            className={cn(
                "text-lg text-center",
                isCorrect === true && "border-green-500",
                isCorrect === false && "border-red-500"
            )}
          />
        </div>
        
        <div className="flex gap-2">
            <Button onClick={handleGuess} className="w-full" disabled={isCorrect === true}>
                Submit
            </Button>
             <Button onClick={nextWord} className="w-full" variant="secondary">
                <RefreshCw className="mr-2 h-4 w-4" />
                Skip
            </Button>
        </div>
        
        <div className="flex justify-between items-center">
            <p className="font-semibold">Score: {score}</p>
            <Button onClick={showHint} variant="ghost" size="sm">
                <Lightbulb className="mr-2 h-4 w-4"/>
                Hint
            </Button>
        </div>
        
      </CardContent>
    </Card>
  );
}
