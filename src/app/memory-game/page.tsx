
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
import { RefreshCw, BrainCircuit, Star, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const cardIcons = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼"];

const createShuffledBoard = () => {
  const duplicatedIcons = [...cardIcons, ...cardIcons];
  return duplicatedIcons
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => ({
      icon: value,
      isFlipped: false,
      isMatched: false,
    }));
};

type CardType = {
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export default function MemoryGamePage() {
  const [board, setBoard] = useState<CardType[]>(createShuffledBoard());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIndex, secondIndex] = flippedIndices;
      if (board[firstIndex].icon === board[secondIndex].icon) {
        // It's a match
        const newBoard = [...board];
        newBoard[firstIndex].isMatched = true;
        newBoard[secondIndex].isMatched = true;
        setBoard(newBoard);
        setFlippedIndices([]);
        setMoves(m => m + 1);

        if (newBoard.every(card => card.isMatched)) {
            setIsGameOver(true);
        }
      } else {
        // Not a match, flip back after a delay
        setTimeout(() => {
          const newBoard = [...board];
          newBoard[firstIndex].isFlipped = false;
          newBoard[secondIndex].isFlipped = false;
          setBoard(newBoard);
          setFlippedIndices([]);
          setMoves(m => m + 1);
        }, 1000);
      }
    }
  }, [flippedIndices, board]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || board[index].isFlipped) {
      return;
    }

    const newBoard = [...board];
    newBoard[index].isFlipped = true;
    setBoard(newBoard);
    setFlippedIndices([...flippedIndices, index]);
  };
  
  const resetGame = () => {
      setBoard(createShuffledBoard());
      setFlippedIndices([]);
      setMoves(0);
      setIsGameOver(false);
  }

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2"><BrainCircuit/> Memory Game</CardTitle>
        <CardDescription>Match all the pairs to win!</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6">
         <div className="flex justify-around w-full text-lg font-semibold">
            <p>Moves: <span className="font-bold text-primary">{moves}</span></p>
         </div>
        
        <div className="grid grid-cols-4 gap-4">
          {board.map((card, index) => (
            <div key={index} onClick={() => handleCardClick(index)} className={cn(
                "w-16 h-20 sm:w-20 sm:h-24 rounded-lg cursor-pointer transition-transform duration-500",
                "transform-style-3d",
                card.isFlipped ? 'rotate-y-180' : ''
            )}>
                 <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-muted hover:bg-muted/80 rounded-lg">
                    {/* This is the back of the card */}
                 </div>
                 <div className="absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center bg-primary/20 rounded-lg text-4xl sm:text-5xl">
                    {card.icon}
                 </div>
            </div>
          ))}
        </div>
        
        {isGameOver ? (
            <div className="text-center space-y-2">
                <p className="text-2xl font-bold text-green-500">You Won!</p>
                <p>Congratulations, you matched all pairs in {moves} moves.</p>
                <Button onClick={resetGame}>
                     <RefreshCw className="mr-2 h-4 w-4"/>
                    Play Again
                </Button>
            </div>
        ) : (
             <Button onClick={resetGame} variant="outline">
                <RefreshCw className="mr-2 h-4 w-4"/>
                Reset Game
            </Button>
        )}
      </CardContent>
    </Card>
  );
}

// Add some styles to your globals.css for the 3D effect
/*
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  .transform-style-3d {
    transform-style: preserve-3d;
  }
  .rotate-y-180 {
    transform: rotateY(180deg);
  }
  .backface-hidden {
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
}
*/
