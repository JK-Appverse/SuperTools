"use client";

import { useState, useEffect } from "react";
import type { DateRange } from "react-day-picker";
import { add, format } from "date-fns";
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

type Event = {
  id: string;
  text: string;
};

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [events, setEvents] = useState<Record<string, Event[]>>({});
  const [newEventText, setNewEventText] = useState("");
  
  useEffect(() => {
    setDate(new Date());
  }, []);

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
            />
            <Button onClick={handleAddEvent} size="icon" aria-label="Add event">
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
  );
}
