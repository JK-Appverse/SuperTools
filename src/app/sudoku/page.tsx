
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, RefreshCw, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

// Puzzle and its solution
const initialPuzzle = [
    [5, 3, null, null, 7, null, null, null, null],
    [6, null, null, 1, 9, 5, null, null, null],
    [null, 9, 8, null, null, null, null, 6, null],
    [8, null, null, null, 6, null, null, null, 3],
    [4, null, null, 8, null, 3, null, null, 1],
    [7, null, null, null, 2, null, null, null, 6],
    [null, 6, null, null, null, null, 2, 8, null],
    [null, null, null, 4, 1, 9, null, null, 5],
    [null, null, null, null, 8, null, null, 7, 9],
];

const solution = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

const generateSudoku = () => JSON.parse(JSON.stringify(initialPuzzle));


export default function SudokuPage() {
    const [board, setBoard] = useState(generateSudoku());
    const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
    const [lives, setLives] = useState(3);
    const [isGameOver, setIsGameOver] = useState(false);
    const [wrongCells, setWrongCells] = useState<string[]>([]);


    const handleCellChange = (row: number, col: number, value: string) => {
        if (initialPuzzle[row][col] !== null || isGameOver) return;
        
        const num = value === '' ? null : parseInt(value, 10);
        if (num !== null && (isNaN(num) || num < 1 || num > 9)) return;

        const newBoard = board.map(r => [...r]);
        newBoard[row][col] = num;

        if (num !== null && num !== solution[row][col]) {
            setLives(l => l - 1);
            const cellKey = `${row}-${col}`;
            setWrongCells(prev => [...prev, cellKey]);
            setTimeout(() => {
                newBoard[row][col] = null;
                setBoard(newBoard);
                setWrongCells(prev => prev.filter(c => c !== cellKey));
            }, 1000);
        }
        
        setBoard(newBoard);
    };
    
    useEffect(() => {
        if (lives <= 0) {
            setIsGameOver(true);
        }
    }, [lives]);

    const resetGame = () => {
        setBoard(generateSudoku());
        setSelectedCell(null);
        setLives(3);
        setIsGameOver(false);
        setWrongCells([]);
    }

    return (
        <Card className="max-w-lg mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Brain /> Sudoku</CardTitle>
                <CardDescription>Fill the grid, but be careful! 3 wrong moves and the game is over.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="flex justify-between w-full items-center px-2">
                    <div className="flex gap-1">
                        {Array.from({ length: 3 }).map((_, i) => (
                           <Heart key={i} className={cn("w-6 h-6 text-red-500 transition-all", i < lives ? "fill-red-500" : "opacity-25")}/>
                        ))}
                    </div>
                     <Button onClick={resetGame} variant="outline" size="sm"><RefreshCw className="mr-2 h-4 w-4"/> New Game</Button>
                </div>

                <div className={cn("grid grid-cols-9 bg-black border-2 border-black relative", isGameOver && "pointer-events-none opacity-50")}>
                    {board.map((row, rowIndex) =>
                        row.map((cell, colIndex) => {
                            const isSubgridBoundaryRight = (colIndex + 1) % 3 === 0 && colIndex < 8;
                            const isSubgridBoundaryBottom = (rowIndex + 1) % 3 === 0 && rowIndex < 8;
                            const isInitial = initialPuzzle[rowIndex][colIndex] !== null;
                            const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
                            const isWrong = wrongCells.includes(`${rowIndex}-${colIndex}`);

                            return (
                                <input
                                    key={`${rowIndex}-${colIndex}`}
                                    type="text"
                                    maxLength={1}
                                    value={cell ?? ''}
                                    onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                                    readOnly={isInitial}
                                    className={cn(
                                        "w-10 h-10 sm:w-12 sm:h-12 text-center text-xl font-bold bg-white text-black transition-colors duration-300",
                                        "border-t border-l border-gray-300",
                                        isSubgridBoundaryRight && "border-r-2 border-r-black",
                                        isSubgridBoundaryBottom && "border-b-2 border-b-black",
                                        isInitial ? "bg-gray-200 cursor-not-allowed" : "text-blue-600",
                                        isSelected && !isWrong && "bg-blue-100",
                                        isWrong && "bg-red-300 animate-pulse"
                                    )}
                                    onClick={() => !isGameOver && setSelectedCell({ row: rowIndex, col: colIndex })}
                                />
                            )
                        })
                    )}
                    {isGameOver && (
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white">
                           <h3 className="text-3xl font-bold">Game Over</h3>
                           <Button onClick={resetGame} variant="secondary" className="mt-4">Play Again</Button>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

    