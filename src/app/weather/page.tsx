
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
import { Input } from "@/components/ui/input";
import { Sun, Cloud, Wind, Thermometer, MapPin } from "lucide-react";

// Mock data as we can't make real API calls
const mockWeatherData = {
    "New York": { temp: 18, condition: "Partly Cloudy", wind: 12 },
    "London": { temp: 14, condition: "Cloudy", wind: 20 },
    "Tokyo": { temp: 22, condition: "Sunny", wind: 8 },
    "Mumbai": { temp: 31, condition: "Sunny", wind: 15 },
};

type WeatherData = { temp: number; condition: string; wind: number };
type City = keyof typeof mockWeatherData;

export default function WeatherPage() {
  const [city, setCity] = useState<City>("Mumbai");
  const [weather, setWeather] = useState<WeatherData | null>(mockWeatherData["Mumbai"]);
  
  const handleSearch = () => {
      const cityData = mockWeatherData[city as City];
      setWeather(cityData || null);
  }

  const getWeatherIcon = (condition: string) => {
      if (condition.includes("Cloudy")) return <Cloud className="w-24 h-24 text-gray-400"/>;
      if (condition.includes("Sunny")) return <Sun className="w-24 h-24 text-yellow-400"/>;
      return <Thermometer className="w-24 h-24 text-gray-500"/>
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><MapPin/> Weather App</CardTitle>
        <CardDescription>
          Get the current weather for a city. (Mock Data)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-2">
            <Input 
                value={city}
                onChange={(e) => setCity(e.target.value as City)}
                placeholder="Enter city name..."
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button onClick={handleSearch}>Search</Button>
        </div>

        {weather ? (
            <div className="flex flex-col items-center text-center gap-4 p-8 bg-muted rounded-lg">
                {getWeatherIcon(weather.condition)}
                <h3 className="text-2xl font-bold">{city}</h3>
                <p className="text-6xl font-extrabold text-primary">{weather.temp}°C</p>
                <p className="text-xl text-muted-foreground">{weather.condition}</p>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Wind className="w-5 h-5" />
                    <span>{weather.wind} km/h</span>
                </div>
            </div>
        ): (
            <div className="text-center p-8 bg-muted rounded-lg">
                <p>City not found. Try New York, London, Tokyo, or Mumbai.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
