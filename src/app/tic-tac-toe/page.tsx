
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
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type Player = "X" | "O";
type SquareValue = Player | null;

const Square = ({ value, onSquareClick, isWinning }: { value: SquareValue; onSquareClick: () => void; isWinning: boolean }) => {
  return (
    <button
      className={cn(
        "w-16 h-16 sm:w-24 sm:h-24 border-2 border-primary rounded-lg flex items-center justify-center text-3xl sm:text-4xl font-bold transition-all duration-200",
        "hover:bg-primary/10",
        isWinning ? "bg-primary/20" : "",
        value === "X" ? "text-blue-500" : "text-red-500"
      )}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
};

export default function TicTacToePage() {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : [];

  const handleClick = (i: number) => {
    if (winner || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };

  const handleReset = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else if (squares.every(Boolean)) {
    status = "Draw!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Tic-Tac-Toe</CardTitle>
        <CardDescription>A classic game for two players.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6">
        <div className="text-xl font-semibold">{status}</div>
        <div className="relative">
          <div className="grid grid-cols-3 gap-2">
            {squares.map((square, i) => (
              <Square 
                key={i} 
                value={square} 
                onSquareClick={() => handleClick(i)}
                isWinning={winningLine.includes(i)}
              />
            ))}
          </div>
          {/* This logic can be improved to draw a line with CSS transforms, but for simplicity, an SVG is used. */}
          {winnerInfo && (
            <svg
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              style={{'--stroke-dashoffset': 0} as React.CSSProperties}
            >
              <line
                x1={winnerInfo.x1}
                y1={winnerInfo.y1}
                x2={winnerInfo.x2}
                y2={winnerInfo.y2}
                stroke="hsl(var(--foreground))"
                strokeWidth="4"
                strokeLinecap="round"
                className="animate-draw-line"
              />
            </svg>
          )}
        </div>
        <Button onClick={handleReset} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Reset Game
        </Button>
      </CardContent>
    </Card>
  );
}

function calculateWinner(squares: SquareValue[]) {
  const lines = [
    // Horizontal
    { line: [0, 1, 2], coords: { x1: 16, y1: 16, x2: 84, y2: 16 } },
    { line: [3, 4, 5], coords: { x1: 16, y1: 50, x2: 84, y2: 50 } },
    { line: [6, 7, 8], coords: { x1: 16, y1: 84, x2: 84, y2: 84 } },
    // Vertical
    { line: [0, 3, 6], coords: { x1: 16, y1: 16, x2: 16, y2: 84 } },
    { line: [1, 4, 7], coords: { x1: 50, y1: 16, x2: 50, y2: 84 } },
    { line: [2, 5, 8], coords: { x1: 84, y1: 16, x2: 84, y2: 84 } },
    // Diagonal
    { line: [0, 4, 8], coords: { x1: 16, y1: 16, x2: 84, y2: 84 } },
    { line: [2, 4, 6], coords: { x1: 84, y1: 16, x2: 16, y2: 84 } },
  ];

  for (let i = 0; i < lines.length; i++) {
    const { line, coords } = lines[i];
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return {
        winner: squares[a],
        line,
        ...coords
      };
    }
  }
  return null;
}

// Add this to your tailwind.config.ts to animate the line
/*
keyframes: {
    'draw-line': {
        '0%': { 'stroke-dasharray': '1000', 'stroke-dashoffset': '1000' },
        '100%': { 'stroke-dasharray': '1000', 'stroke-dashoffset': '0' },
    },
},
animation: {
    'draw-line': 'draw-line 0.5s ease-out forwards',
},
*/
