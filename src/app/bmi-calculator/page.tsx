
"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HeartPulse } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BmiCalculatorPage() {
  const [height, setHeight] = useState("170"); // in cm
  const [weight, setWeight] = useState("65"); // in kg
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBmi = () => {
    const h = parseFloat(height) / 100; // convert cm to meters
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      const calculatedBmi = w / (h * h);
      setBmi(calculatedBmi);
    } else {
      setBmi(null);
    }
  };
  
  const bmiCategory = useMemo(() => {
    if (!bmi) return { text: "", color: "" };
    if (bmi < 18.5) return { text: "Underweight", color: "text-blue-500" };
    if (bmi < 24.9) return { text: "Normal weight", color: "text-green-500" };
    if (bmi < 29.9) return { text: "Overweight", color: "text-yellow-500" };
    return { text: "Obesity", color: "text-red-500" };
  }, [bmi]);

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><HeartPulse/> BMI Calculator</CardTitle>
        <CardDescription>
          Calculate your Body Mass Index (BMI).
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input id="height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
            </div>
        </div>
        <Button onClick={calculateBmi} className="w-full">Calculate BMI</Button>
        {bmi && (
            <div className="pt-4 text-center border-t">
                <h3 className="text-lg font-semibold">Your BMI is</h3>
                <p className="text-5xl font-bold text-primary my-2">{bmi.toFixed(1)}</p>
                <p className={cn("text-lg font-semibold", bmiCategory.color)}>{bmiCategory.text}</p>
                 <p className="text-xs text-muted-foreground mt-4">
                    Please note: BMI is a general indicator and might not be accurate for everyone. Consult a healthcare professional for health advice.
                 </p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
