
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
import { RefreshCw, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const generateRandomNumber = () => Math.floor(Math.random() * 100) + 1;

export default function GuessTheNumberPage() {
  const [secretNumber, setSecretNumber] = useState(generateRandomNumber());
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const { toast } = useToast();

  const handleGuess = () => {
    const numGuess = parseInt(guess, 10);
    if (isNaN(numGuess)) {
      setFeedback("Please enter a valid number.");
      return;
    }

    setAttempts(attempts + 1);
    
    if (numGuess === secretNumber) {
      setFeedback(`Correct! You guessed it in ${attempts + 1} attempts.`);
      setIsGameOver(true);
      toast({
        title: "You won!",
        description: `The number was ${secretNumber}.`,
      });
    } else if (numGuess < secretNumber) {
      setFeedback("Too low! Try a higher number.");
    } else {
      setFeedback("Too high! Try a lower number.");
    }
    setGuess("");
  };

  const handleReset = () => {
    setSecretNumber(generateRandomNumber());
    setGuess("");
    setFeedback("");
    setAttempts(0);
    setIsGameOver(false);
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target /> Guess The Number
        </CardTitle>
        <CardDescription>
          I'm thinking of a number between 1 and 100.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="guess">Your Guess</Label>
          <Input
            id="guess"
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !isGameOver && handleGuess()}
            disabled={isGameOver}
            placeholder="Enter your guess"
            className="text-lg text-center"
          />
        </div>

        <Button onClick={handleGuess} className="w-full" disabled={isGameOver}>
          Guess
        </Button>
        
        {feedback && (
          <div className="p-4 bg-muted text-center rounded-lg">
            <p className="font-semibold">{feedback}</p>
          </div>
        )}

        {isGameOver && (
          <Button onClick={handleReset} className="w-full" variant="secondary">
             <RefreshCw className="mr-2 h-4 w-4" />
            Play Again
          </Button>
        )}
        <p className="text-center text-sm text-muted-foreground">Attempts: {attempts}</p>
      </CardContent>
    </Card>
  );
}
