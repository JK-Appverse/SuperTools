
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

// Basic Sudoku logic
const generateSudoku = () => {
    // For simplicity, using a pre-defined puzzle. A real generator is complex.
    const puzzle = [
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
    return puzzle;
};

export default function SudokuPage() {
    const [board, setBoard] = useState(generateSudoku());
    const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);

    const handleCellChange = (row: number, col: number, value: string) => {
        if (board[row][col] !== null) return; // Cannot change pre-filled numbers
        
        const num = value === '' ? null : parseInt(value, 10);
        if (num !== null && (isNaN(num) || num < 1 || num > 9)) return;

        const newBoard = board.map(r => [...r]);
        // This is a simplified implementation, it does not validate the move.
        newBoard[row][col] = num;
        setBoard(newBoard);
    };
    
    const isInitialValue = (row: number, col: number) => {
        return generateSudoku()[row][col] !== null;
    }
    
    const resetGame = () => {
        setBoard(generateSudoku());
        setSelectedCell(null);
    }

    return (
        <Card className="max-w-lg mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Brain /> Sudoku</CardTitle>
                <CardDescription>Fill in the grid. Each row, column, and 3x3 box must contain 1-9.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                <div className="grid grid-cols-9 bg-black border-2 border-black">
                    {board.map((row, rowIndex) =>
                        row.map((cell, colIndex) => {
                            const isSubgridBoundaryRight = (colIndex + 1) % 3 === 0 && colIndex < 8;
                            const isSubgridBoundaryBottom = (rowIndex + 1) % 3 === 0 && rowIndex < 8;

                            return (
                                <input
                                    key={`${rowIndex}-${colIndex}`}
                                    type="text"
                                    maxLength={1}
                                    value={cell ?? ''}
                                    onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                                    readOnly={isInitialValue(rowIndex, colIndex)}
                                    className={cn(
                                        "w-10 h-10 sm:w-12 sm:h-12 text-center text-xl font-bold bg-white text-black",
                                        "border-t border-l border-gray-300",
                                        isSubgridBoundaryRight && "border-r-2 border-r-black",
                                        isSubgridBoundaryBottom && "border-b-2 border-b-black",
                                        isInitialValue(rowIndex, colIndex) ? "bg-gray-200" : "text-blue-600",
                                        selectedCell?.row === rowIndex && "bg-blue-100",
                                        selectedCell?.col === colIndex && "bg-blue-100"
                                    )}
                                    onClick={() => setSelectedCell({ row: rowIndex, col: colIndex })}
                                />
                            )
                        })
                    )}
                </div>
                 <Button onClick={resetGame} variant="outline"><RefreshCw className="mr-2"/> New Game</Button>
            </CardContent>
        </Card>
    );
}

