
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RefreshCw, Gamepad2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RandomNumberGeneratorPage() {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [randomNumber, setRandomNumber] = useState<number | null>(null);
  const { toast } = useToast();

  const generateNumber = () => {
    const minVal = parseInt(min, 10);
    const maxVal = parseInt(max, 10);

    if (isNaN(minVal) || isNaN(maxVal) || minVal >= maxVal) {
      toast({
        variant: "destructive",
        title: "Invalid Range",
        description: "Please ensure 'Min' is less than 'Max'.",
      });
      setRandomNumber(null);
      return;
    }

    const newNumber = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    setRandomNumber(newNumber);
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Gamepad2/> Random Number Generator</CardTitle>
        <CardDescription>
          Generate a random number within a specified range.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="min-val">Min Value</Label>
            <Input id="min-val" type="number" value={min} onChange={(e) => setMin(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="max-val">Max Value</Label>
            <Input id="max-val" type="number" value={max} onChange={(e) => setMax(e.target.value)} />
          </div>
        </div>
        <Button onClick={generateNumber} className="w-full">
          <RefreshCw className="mr-2" /> Generate
        </Button>
        {randomNumber !== null && (
          <div className="pt-4 text-center border-t">
            <h3 className="text-lg font-semibold">Your Random Number Is</h3>
            <p className="text-7xl font-bold text-primary my-4 animate-in fade-in zoom-in-50 duration-500">
              {randomNumber}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
