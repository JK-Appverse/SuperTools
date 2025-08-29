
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
import { Hand, Scissors, Scroll, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type Choice = "rock" | "paper" | "scissors";
const choices: Choice[] = ["rock", "paper", "scissors"];

const choiceIcons = {
  rock: <Hand className="w-16 h-16 transform -rotate-90" />,
  paper: <Scroll className="w-16 h-16" />,
  scissors: <Scissors className="w-16 h-16" />,
};

export default function RockPaperScissorsPage() {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [scores, setScores] = useState({ player: 0, computer: 0 });

  const handlePlayerChoice = (choice: Choice) => {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(computerChoice);
    determineWinner(choice, computerChoice);
  };

  const determineWinner = (player: Choice, computer: Choice) => {
    if (player === computer) {
      setResult("It's a tie!");
    } else if (
      (player === "rock" && computer === "scissors") ||
      (player === "paper" && computer === "rock") ||
      (player === "scissors" && computer === "paper")
    ) {
      setResult("You win!");
      setScores((s) => ({ ...s, player: s.player + 1 }));
    } else {
      setResult("Computer wins!");
      setScores((s) => ({ ...s, computer: s.computer + 1 }));
    }
  };
  
  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
  }
  
  const restartGame = () => {
    resetGame();
    setScores({ player: 0, computer: 0 });
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle>Rock Paper Scissors</CardTitle>
        <CardDescription>
          Can you beat the computer? Make your choice!
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-8">
        <div className="flex justify-around w-full items-center">
            <div className="text-center">
                <p className="text-lg font-semibold">Player</p>
                <p className="text-3xl font-bold text-primary">{scores.player}</p>
            </div>
            <div className="text-center">
                <p className="text-lg font-semibold">Computer</p>
                <p className="text-3xl font-bold text-destructive">{scores.computer}</p>
            </div>
        </div>

        <div className="flex justify-around w-full min-h-[120px] items-center">
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 flex items-center justify-center bg-muted rounded-full">
              {playerChoice && choiceIcons[playerChoice]}
            </div>
            <p>Your Choice</p>
          </div>
          <p className="text-2xl font-bold">VS</p>
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 flex items-center justify-center bg-muted rounded-full">
              {computerChoice && choiceIcons[computerChoice]}
            </div>
            <p>Computer's Choice</p>
          </div>
        </div>
        
        {result ? (
            <div className="text-center space-y-4">
                <p className={cn(
                    "text-3xl font-bold",
                    result === "You win!" && "text-green-500",
                    result === "Computer wins!" && "text-red-500"
                )}>{result}</p>
                <Button onClick={resetGame}>Play Again</Button>
            </div>
        ) : (
             <div className="flex space-x-4">
                {choices.map((choice) => (
                  <Button
                    key={choice}
                    onClick={() => handlePlayerChoice(choice)}
                    size="lg"
                    variant="outline"
                    className="p-4 flex flex-col h-auto gap-2"
                  >
                    {choiceIcons[choice]}
                    <span className="capitalize">{choice}</span>
                  </Button>
                ))}
              </div>
        )}
        
        <Button onClick={restartGame} variant="link" size="sm">
            <RefreshCw className="mr-2 h-4 w-4"/>
            Restart Game
        </Button>
        
      </CardContent>
    </Card>
  );
}
