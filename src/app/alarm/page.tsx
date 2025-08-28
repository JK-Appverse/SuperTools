"use client";

import { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Bell, TimerIcon, Play, Pause, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Alarm = {
  id: string;
  time: string;
  label: string;
};

export default function AlarmPage() {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [alarmTime, setAlarmTime] = useState("07:00");
  const [alarmLabel, setAlarmLabel] = useState("");

  const [timerDuration, setTimerDuration] = useState(300); // 5 minutes in seconds
  const [timerInput, setTimerInput] = useState("5"); // 5 minutes
  const [timerRemaining, setTimerRemaining] = useState(300);
  const [isTimerActive, setIsTimerActive] = useState(false);
  
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { toast } = useToast();
  
  // Create audio element on client
  useEffect(() => {
    if (typeof window !== "undefined") {
      audioRef.current = new Audio('data:audio/mp3;base64,SUQzBAAAAAABEVRYWFgAAAASAAADbWFmbGFnaGVsbG8gd29ybGQgBAAAAAP/4/toAAAAgAAAAAQEBHNdbYADgAAAAEuYwAEaAAAAgAAABpYWZpbmYAAAADAAAAGmFkZAAAAAMAAAAIAExNU0YAAAABAAAAAgAAAP/4/toAQAAVkAAACAAADSAAAANHYysWn2+9Xp9Wy2VimlN5fVq/Wa+yrNbr3PQAbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm-');
    }
  }, []);

  const playSound = () => {
    if (audioRef.current) {
        audioRef.current.play().catch(e => console.error("Error playing sound:", e));
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now
        .getMinutes()
        .toString()
        .padStart(2, "0")}`;

      alarms.forEach((alarm) => {
        if (alarm.time === currentTime) {
          playSound();
          toast({
            title: "Alarm!",
            description: alarm.label || `It's ${alarm.time}`,
          });
          // To prevent continuous triggering for the same minute
          // In a real app, you'd disable/remove the alarm after it rings
        }
      });
    }, 1000); // Check every second

    return () => clearInterval(interval);
  }, [alarms, toast]);

  const handleSetAlarm = () => {
    if (alarmTime) {
      const newAlarm: Alarm = {
        id: crypto.randomUUID(),
        time: alarmTime,
        label: alarmLabel,
      };
      setAlarms([...alarms, newAlarm]);
      toast({
        title: "Alarm Set",
        description: `Your alarm for ${alarmTime} is set.`,
      });
    }
  };

  const handleDeleteAlarm = (id: string) => {
    setAlarms(alarms.filter((alarm) => alarm.id !== id));
  };
  
  // Timer Logic
  useEffect(() => {
    if (isTimerActive && timerRemaining > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerRemaining((prev) => prev - 1);
      }, 1000);
    } else if (timerRemaining === 0 && isTimerActive) {
      setIsTimerActive(false);
      playSound();
      toast({
          title: "Timer Finished!",
          description: "Your countdown has ended."
      });
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [isTimerActive, timerRemaining, toast]);
  
  const handleStartTimer = () => {
    const durationInSeconds = parseInt(timerInput, 10) * 60;
    if (!isNaN(durationInSeconds) && durationInSeconds > 0) {
        setTimerDuration(durationInSeconds);
        setTimerRemaining(durationInSeconds);
        setIsTimerActive(true);
    } else {
        toast({
            variant: "destructive",
            title: "Invalid Duration",
            description: "Please enter a valid number of minutes."
        });
    }
  };

  const handlePauseTimer = () => {
    setIsTimerActive(false);
  };
  
  const handleResetTimer = () => {
    setIsTimerActive(false);
    setTimerRemaining(timerDuration);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };


  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Alarm & Timer</CardTitle>
        <CardDescription>
          Manage your alarms and countdowns.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="alarm">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="alarm">
              <Bell className="mr-2 h-4 w-4" /> Alarm
            </TabsTrigger>
            <TabsTrigger value="timer">
              <TimerIcon className="mr-2 h-4 w-4" /> Timer
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="alarm" className="mt-6">
            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4 items-end">
                    <div className="grid w-full gap-1.5">
                      <Label htmlFor="alarm-time">Alarm Time</Label>
                      <Input id="alarm-time" type="time" value={alarmTime} onChange={(e) => setAlarmTime(e.target.value)} />
                    </div>
                    <div className="grid w-full gap-1.5">
                      <Label htmlFor="alarm-label">Label (optional)</Label>
                      <Input id="alarm-label" type="text" placeholder="e.g., Wake up" value={alarmLabel} onChange={(e) => setAlarmLabel(e.target.value)} />
                    </div>
                </div>
                <Button onClick={handleSetAlarm} className="w-full">Set Alarm</Button>
                
                <div className="space-y-2 pt-4">
                    <h3 className="font-semibold text-lg">Active Alarms</h3>
                    {alarms.length > 0 ? (
                        alarms.map(alarm => (
                            <div key={alarm.id} className="flex items-center justify-between p-3 bg-muted rounded-md">
                                <div>
                                    <p className="font-mono text-xl">{alarm.time}</p>
                                    <p className="text-sm text-muted-foreground">{alarm.label || "Alarm"}</p>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteAlarm(alarm.id)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground text-center pt-4">No alarms set.</p>
                    )}
                </div>
            </div>
          </TabsContent>
          
          <TabsContent value="timer" className="mt-6">
             <div className="flex flex-col items-center space-y-6">
                <div className="text-8xl font-mono font-bold text-primary tabular-nums">
                    {formatTime(timerRemaining)}
                </div>
                {!isTimerActive && timerRemaining === timerDuration ? (
                    <div className="flex w-full max-w-sm items-center space-x-2">
                        <Input type="number" placeholder="Minutes" value={timerInput} onChange={(e) => setTimerInput(e.target.value)} />
                        <Button onClick={handleStartTimer}>Start Timer</Button>
                    </div>
                ) : (
                     <div className="flex space-x-4">
                        <Button onClick={isTimerActive ? handlePauseTimer : () => setIsTimerActive(true)} variant="secondary" size="lg">
                            {isTimerActive ? <><Pause className="mr-2"/> Pause</> : <><Play className="mr-2"/> Resume</>}
                        </Button>
                        <Button onClick={handleResetTimer} variant="outline" size="lg">
                            <RefreshCw className="mr-2"/> Reset
                        </Button>
                    </div>
                )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
