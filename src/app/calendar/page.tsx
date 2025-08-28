"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

type Event = {
  id: string;
  text: string;
};

function CalendarClient() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [events, setEvents] = useState<Record<string, Event[]>>({});
  const [newEventText, setNewEventText] = useState("");

  const selectedDateKey = date ? format(date, "yyyy-MM-dd") : "";
  const selectedDayEvents = events[selectedDateKey] || [];

  const handleAddEvent = () => {
    if (newEventText.trim() && date) {
      const newEvent: Event = { id: crypto.randomUUID(), text: newEventText };
      setEvents((prev) => ({
        ...prev,
        [selectedDateKey]: [...(prev[selectedDateKey] || []), newEvent],
      }));
      setNewEventText("");
    }
  };

  const handleDeleteEvent = (eventId: string) => {
    if (date) {
      setEvents((prev) => ({
        ...prev,
        [selectedDateKey]: prev[selectedDateKey].filter(
          (event) => event.id !== eventId
        ),
      }));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Calendar</CardTitle>
          <CardDescription>
            Select a day to view or add events.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>
            Events for {date ? format(date, "MMMM d, yyyy") : "..."}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input
              value={newEventText}
              onChange={(e) => setNewEventText(e.target.value)}
              placeholder="Add a new event..."
              onKeyDown={(e) => e.key === "Enter" && handleAddEvent()}
              disabled={!date}
            />
            <Button onClick={handleAddEvent} size="icon" aria-label="Add event" disabled={!date}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-2">
            {selectedDayEvents.length > 0 ? (
              selectedDayEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-2 bg-muted rounded-md"
                >
                  <p className="text-sm">{event.text}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteEvent(event.id)}
                    aria-label="Delete event"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center pt-4">
                No events for this day.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


export default function CalendarPage() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])
  
  return isClient ? <CalendarClient /> : (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Calendar</CardTitle>
           <CardDescription>
            Select a day to view or add events.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center p-6">
            <Skeleton className="w-full h-[290px]"/>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>
             <Skeleton className="w-48 h-6" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Skeleton className="h-10 flex-grow" />
            <Skeleton className="h-10 w-10" />
          </div>
          <div className="space-y-2 text-sm text-muted-foreground text-center pt-4">
             <p>No events for this day.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}