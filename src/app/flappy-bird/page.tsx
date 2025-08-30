
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bird, Play, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

const GAME_WIDTH = 500;
const GAME_HEIGHT = 600;
const BIRD_SIZE = 30;
const GRAVITY = 0.5;
const JUMP_STRENGTH = -8;
const PIPE_WIDTH = 60;
const PIPE_GAP = 200;
const PIPE_SPEED = -3;

export default function FlappyBirdPage() {
    const [birdPosition, setBirdPosition] = useState(GAME_HEIGHT / 2);
    const [birdVelocity, setBirdVelocity] = useState(0);
    const [pipes, setPipes] = useState<{ x: number, topHeight: number }[]>([]);
    const [score, setScore] = useState(0);
    const [isStarted, setIsStarted] = useState(false);
    const [isGameOver, setIsGameOver] = useState(false);
    const gameLoopRef = useRef<NodeJS.Timeout>();
    const pipeIntervalRef = useRef<NodeJS.Timeout>();

    useEffect(() => {
        if (!isStarted || isGameOver) return;

        gameLoopRef.current = setInterval(() => {
            // Bird physics
            const newVelocity = birdVelocity + GRAVITY;
            const newPosition = birdPosition + newVelocity;
            setBirdVelocity(newVelocity);
            setBirdPosition(newPosition);

            // Move pipes
            setPipes(prevPipes => prevPipes
                .map(pipe => ({ ...pipe, x: pipe.x + PIPE_SPEED }))
                .filter(pipe => pipe.x > -PIPE_WIDTH)
            );

            // Update score
            const passedPipe = pipes.find(p => p.x + PIPE_WIDTH < (GAME_WIDTH / 2 - BIRD_SIZE / 2) && p.x + PIPE_WIDTH - PIPE_SPEED > (GAME_WIDTH / 2 - BIRD_SIZE / 2));
            if (passedPipe) {
                setScore(s => s + 1);
            }

            // Collision detection
            const birdBottom = newPosition + BIRD_SIZE;
            if (birdBottom > GAME_HEIGHT || newPosition < 0) {
                endGame();
            }

            const currentPipe = pipes.find(p => p.x < GAME_WIDTH / 2 + BIRD_SIZE / 2 && p.x + PIPE_WIDTH > GAME_WIDTH / 2 - BIRD_SIZE / 2);
            if (currentPipe) {
                const pipeTop = currentPipe.topHeight;
                const pipeBottom = currentPipe.topHeight + PIPE_GAP;
                if (newPosition < pipeTop || birdBottom > pipeBottom) {
                    endGame();
                }
            }
        }, 1000 / 60);

        return () => {
            if (gameLoopRef.current) clearInterval(gameLoopRef.current);
        };
    }, [isStarted, isGameOver, birdPosition, birdVelocity, pipes]);
    
    useEffect(() => {
        if (!isStarted || isGameOver) return;
        
        pipeIntervalRef.current = setInterval(() => {
            const topHeight = Math.random() * (GAME_HEIGHT - PIPE_GAP - 100) + 50;
            setPipes(prev => [...prev, { x: GAME_WIDTH, topHeight }]);
        }, 1500);

        return () => {
            if (pipeIntervalRef.current) clearInterval(pipeIntervalRef.current);
        };
    }, [isStarted, isGameOver]);

    const startGame = () => {
        setBirdPosition(GAME_HEIGHT / 2);
        setBirdVelocity(0);
        setPipes([]);
        setScore(0);
        setIsGameOver(false);
        setIsStarted(true);
    };

    const endGame = () => {
        setIsGameOver(true);
        if (gameLoopRef.current) clearInterval(gameLoopRef.current);
        if (pipeIntervalRef.current) clearInterval(pipeIntervalRef.current);
    };

    const jump = () => {
        if (!isStarted || isGameOver) return;
        setBirdVelocity(JUMP_STRENGTH);
    };

    return (
        <Card className="max-w-lg mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bird /> Flappy Bird</CardTitle>
                <CardDescription>Click to jump and avoid the pipes. Good luck!</CardDescription>
            </CardHeader>
            <CardContent>
                <div
                    className="relative w-full bg-cyan-300 overflow-hidden border-4 border-black"
                    style={{ height: GAME_HEIGHT }}
                    onClick={jump}
                >
                    {/* Bird */}
                    <div className="absolute text-3xl" style={{ top: birdPosition, left: GAME_WIDTH / 2 - 15 }}>🐦</div>

                    {/* Pipes */}
                    {pipes.map((pipe, i) => (
                        <React.Fragment key={i}>
                            <div className="absolute bg-green-600 border-2 border-black" style={{ left: pipe.x, top: 0, width: PIPE_WIDTH, height: pipe.topHeight }} />
                            <div className="absolute bg-green-600 border-2 border-black" style={{ left: pipe.x, bottom: 0, width: PIPE_WIDTH, height: GAME_HEIGHT - pipe.topHeight - PIPE_GAP }} />
                        </React.Fragment>
                    ))}

                    <div className="absolute top-4 left-4 text-3xl font-bold text-white stroke-black" style={{textShadow: '2px 2px #000'}}>{score}</div>

                    {!isStarted && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <Button onClick={startGame} size="lg"><Play className="mr-2"/> Start Game</Button>
                        </div>
                    )}
                    {isGameOver && (
                         <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white gap-4">
                            <h2 className="text-4xl font-bold">Game Over</h2>
                            <p className="text-xl">Your Score: {score}</p>
                            <Button onClick={startGame}><RefreshCw className="mr-2"/> Play Again</Button>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
