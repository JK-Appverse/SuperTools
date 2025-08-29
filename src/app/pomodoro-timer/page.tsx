
"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RefreshCw, Coffee, BrainCircuit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const WORK_MINUTES = 25;
const SHORT_BREAK_MINUTES = 5;
const LONG_BREAK_MINUTES = 15;

type Mode = "Work" | "Short Break" | "Long Break";

export default function PomodoroTimerPage() {
  const [mode, setMode] = useState<Mode>("Work");
  const [minutes, setMinutes] = useState(WORK_MINUTES);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
     if (typeof window !== "undefined") {
      audioRef.current = new Audio("data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=");
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(s => s - 1);
        } else if (minutes > 0) {
          setMinutes(m => m - 1);
          setSeconds(59);
        } else {
          handleTimerEnd();
        }
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, minutes]);
  
  const handleTimerEnd = () => {
    audioRef.current?.play();
    setIsActive(false);

    if (mode === "Work") {
        const newCycles = cycles + 1;
        setCycles(newCycles);
        const nextMode: Mode = newCycles % 4 === 0 ? "Long Break" : "Short Break";
        switchMode(nextMode);
        toast({ title: "Time for a break!", description: `Great work session. Now take a ${nextMode.toLowerCase()}.` });
    } else {
        switchMode("Work");
        toast({ title: "Back to work!", description: "Your break is over. Let's get focused!" });
    }
  }

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    setIsActive(false);
    setSeconds(0);
    switch (newMode) {
      case "Work": setMinutes(WORK_MINUTES); break;
      case "Short Break": setMinutes(SHORT_BREAK_MINUTES); break;
      case "Long Break": setMinutes(LONG_BREAK_MINUTES); break;
    }
  };
  
  const resetTimer = () => {
    switchMode(mode);
  }

  const totalSeconds = (mode === "Work" ? WORK_MINUTES : mode === "Short Break" ? SHORT_BREAK_MINUTES : LONG_BREAK_MINUTES) * 60;
  const remainingSeconds = minutes * 60 + seconds;
  const progress = (totalSeconds - remainingSeconds) / totalSeconds * 100;
  
  const ModeIcon = mode === 'Work' ? BrainCircuit : Coffee;

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Pomodoro Timer</CardTitle>
        <CardDescription>
          Boost your productivity by working in focused 25-minute intervals.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-8">
        <div className="flex gap-2">
            <Button variant={mode === 'Work' ? 'default' : 'outline'} onClick={() => switchMode('Work')}>Work</Button>
            <Button variant={mode === 'Short Break' ? 'default' : 'outline'} onClick={() => switchMode('Short Break')}>Short Break</Button>
            <Button variant={mode === 'Long Break' ? 'default' : 'outline'} onClick={() => switchMode('Long Break')}>Long Break</Button>
        </div>
        <div className="relative w-64 h-64 flex items-center justify-center">
            <Progress value={progress} className="absolute w-full h-full rounded-full" />
            <div className="absolute w-60 h-60 bg-background rounded-full flex flex-col items-center justify-center">
                 <ModeIcon className="w-12 h-12 text-primary mb-2"/>
                 <p className="text-5xl font-bold font-mono tabular-nums">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                 </p>
                 <p className="text-muted-foreground">{mode}</p>
            </div>
        </div>
        <div className="flex gap-4">
            <Button onClick={() => setIsActive(!isActive)} size="lg" className="w-32">
                {isActive ? <><Pause className="mr-2"/>Pause</> : <><Play className="mr-2"/>Start</>}
            </Button>
            <Button onClick={resetTimer} variant="outline" size="lg">
                <RefreshCw/>
            </Button>
        </div>
        <p className="text-sm text-muted-foreground">Completed work cycles: {cycles}</p>
      </CardContent>
    </Card>
  );
}
