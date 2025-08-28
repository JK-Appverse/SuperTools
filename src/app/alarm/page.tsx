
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
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Bell, TimerIcon, Play, Pause, RefreshCw, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type Alarm = {
  id: string;
  time: string;
  label: string;
  sound: string;
  soundName?: string; // To store the name of the uploaded file
};

const defaultSound = "data:audio/mp3;base64,SUQzBAAAAAABEVRYWFgAAAASAAADbWFmbGFnaGVsbG8gd29ybGQgBAAAAAP/4/toAAAAgAAAAAQEBHNdbYADgAAAAEuYwAEaAAAAgAAABpYWZpbmYAAAADAAAAGmFkZAAAAAMAAAAIAExNU0YAAAABAAAAAgAAAP/4/toAQAAVkAAACAAADSAAAANHYysWn2+9Xp9Wy2VimlN5fVq/Wa+yrNbr3PQAbm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm....";

export default function AlarmPage() {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [alarmTime, setAlarmTime] = useState("07:00");
  const [alarmLabel, setAlarmLabel] = useState("");
  const [alarmSoundFile, setAlarmSoundFile] = useState<File | null>(null);

  const [timerInputs, setTimerInputs] = useState({ hours: 0, minutes: 5, seconds: 0 });
  const [timerDuration, setTimerDuration] = useState(300);
  const [timerRemaining, setTimerRemaining] = useState(300);
  const [isTimerActive, setIsTimerActive] = useState(false);

  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedAlarms = localStorage.getItem("alarms");
      if (savedAlarms) {
        // We don't restore Blob URLs, so we reset sounds to default
        const parsedAlarms: Alarm[] = JSON.parse(savedAlarms).map((alarm: Alarm) => ({
          ...alarm,
          sound: defaultSound, // Reset sound to default on load
          soundName: alarm.soundName ? alarm.soundName : undefined
        }));
        setAlarms(parsedAlarms);
      }
    } catch (error) {
      console.error("Failed to load alarms from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      // Don't save blob URLs in localStorage
      const savableAlarms = alarms.map(({ sound, ...rest }) => rest);
      localStorage.setItem("alarms", JSON.stringify(savableAlarms));
    } catch (error) {
      console.error("Failed to save alarms to localStorage", error);
    }
  }, [alarms]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      audioRef.current = new Audio();
    }
  }, []);

  const playSound = (soundSrc: string) => {
    if (audioRef.current) {
      audioRef.current.src = soundSrc;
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
          playSound(alarm.sound);
          toast({
            title: "Alarm!",
            description: alarm.label || `It's ${alarm.time}`,
          });
          // In a real app, you'd disable/remove the alarm after it rings
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [alarms, toast]);

  const handleSetAlarm = () => {
    if (alarmTime) {
      const soundUrl = alarmSoundFile ? URL.createObjectURL(alarmSoundFile) : defaultSound;
      const newAlarm: Alarm = {
        id: crypto.randomUUID(),
        time: alarmTime,
        label: alarmLabel,
        sound: soundUrl,
        soundName: alarmSoundFile ? alarmSoundFile.name : 'Default Sound'
      };
      setAlarms([...alarms, newAlarm]);
      toast({
        title: "Alarm Set",
        description: `Your alarm for ${alarmTime} is set.`,
      });
      setAlarmLabel("");
      setAlarmSoundFile(null);
    }
  };

  const handleDeleteAlarm = (id: string) => {
    const alarmToDelete = alarms.find(alarm => alarm.id === id);
    if (alarmToDelete && alarmToDelete.sound !== defaultSound) {
      URL.revokeObjectURL(alarmToDelete.sound);
    }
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
      playSound(defaultSound);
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

  const handleTimerInputChange = (unit: 'hours' | 'minutes' | 'seconds', value: string) => {
    const numValue = parseInt(value, 10);
    setTimerInputs(prev => ({ ...prev, [unit]: isNaN(numValue) ? 0 : numValue }));
  };
  
  const handleStartTimer = () => {
    const { hours, minutes, seconds } = timerInputs;
    const durationInSeconds = (hours * 3600) + (minutes * 60) + seconds;
    if (durationInSeconds > 0) {
      setTimerDuration(durationInSeconds);
      setTimerRemaining(durationInSeconds);
      setIsTimerActive(true);
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Duration",
        description: "Please enter a time greater than zero.",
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

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Alarm & Timer</CardTitle>
        <CardDescription>
          Manage your alarms and countdowns. Your alarms are saved automatically.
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="alarm-time">Alarm Time</Label>
                  <Input id="alarm-time" type="time" value={alarmTime} onChange={(e) => setAlarmTime(e.target.value)} />
                </div>
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="alarm-label">Label (optional)</Label>
                  <Input id="alarm-label" type="text" placeholder="e.g., Wake up" value={alarmLabel} onChange={(e) => setAlarmLabel(e.target.value)} />
                </div>
              </div>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="alarm-sound">Custom Sound (optional)</Label>
                <div className="flex items-center gap-2">
                  <Input 
                    id="alarm-sound" 
                    type="file" 
                    accept="audio/*"
                    onChange={(e) => setAlarmSoundFile(e.target.files ? e.target.files[0] : null)}
                    className="hidden"
                  />
                  <label htmlFor="alarm-sound" className={cn(buttonVariants({ variant: "outline" }), "w-full cursor-pointer")}>
                     <Upload className="mr-2 h-4 w-4"/> 
                     {alarmSoundFile ? alarmSoundFile.name : "Upload Audio"}
                  </label>
                  {alarmSoundFile && (
                    <Button variant="ghost" size="icon" onClick={() => setAlarmSoundFile(null)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">If no file is selected, a default sound will be used.</p>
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
                <div className="text-6xl sm:text-8xl font-mono font-bold text-primary tabular-nums">
                    {formatTime(timerRemaining)}
                </div>
                {!isTimerActive && timerRemaining === timerDuration ? (
                    <div className="w-full max-w-md space-y-4">
                      <div className="flex justify-center gap-2 sm:gap-4">
                          <div className="grid w-full gap-1.5 text-center">
                            <Label htmlFor="hours">Hours</Label>
                            <Input id="hours" type="number" min="0" value={timerInputs.hours} onChange={(e) => handleTimerInputChange('hours', e.target.value)} className="text-center"/>
                          </div>
                           <div className="grid w-full gap-1.5 text-center">
                            <Label htmlFor="minutes">Minutes</Label>
                            <Input id="minutes" type="number" min="0" max="59" value={timerInputs.minutes} onChange={(e) => handleTimerInputChange('minutes', e.target.value)} className="text-center"/>
                          </div>
                           <div className="grid w-full gap-1.5 text-center">
                            <Label htmlFor="seconds">Seconds</Label>
                            <Input id="seconds" type="number" min="0" max="59" value={timerInputs.seconds} onChange={(e) => handleTimerInputChange('seconds', e.target.value)} className="text-center"/>
                          </div>
                      </div>
                      <Button onClick={handleStartTimer} className="w-full">Start Timer</Button>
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
