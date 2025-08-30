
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
import { Label } from "@/components/ui/label";
import { CakeSlice } from "lucide-react";
import { differenceInYears, differenceInMonths, differenceInDays } from 'date-fns';

export default function AgeCalculatorPage() {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState<{ years: number; months: number; days: number } | null>(null);

  const calculateAge = () => {
    const dob = new Date(birthDate);
    if (isNaN(dob.getTime())) {
        setAge(null);
        return;
    }
    const now = new Date();

    const years = differenceInYears(now, dob);
    const months = differenceInMonths(now, dob) % 12;
    // To get remaining days, we need a bit more complex logic
    let days = differenceInDays(now, dob);
    for(let i=0; i < years; i++) {
        const year = dob.getFullYear() + i;
        days -= (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) ? 366 : 365;
    }
     for(let i=0; i < months; i++) {
        const month = (dob.getMonth() + i) % 12;
        const year = dob.getFullYear() + years + Math.floor((dob.getMonth() + i) / 12);
        days -= new Date(year, month + 1, 0).getDate();
    }


    setAge({ years, months, days: Math.max(0, days) });
  };
  
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><CakeSlice/> Age Calculator</CardTitle>
        <CardDescription>
          Enter your date of birth to calculate your exact age.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-2">
          <Label htmlFor="birthdate">Date of Birth</Label>
          <Input 
            id="birthdate" 
            type="date" 
            value={birthDate} 
            onChange={(e) => setBirthDate(e.target.value)}
            className="text-base"
           />
        </div>
        <Button onClick={calculateAge} className="w-full">Calculate Age</Button>
        {age && (
            <div className="pt-4 text-center border-t">
                <h3 className="text-lg font-semibold mb-2">Your Age Is</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 bg-muted rounded-lg">
                        <p className="text-3xl font-bold text-primary">{age.years}</p>
                        <p className="text-muted-foreground">Years</p>
                    </div>
                     <div className="p-4 bg-muted rounded-lg">
                        <p className="text-3xl font-bold text-primary">{age.months}</p>
                        <p className="text-muted-foreground">Months</p>
                    </div>
                     <div className="p-4 bg-muted rounded-lg">
                        <p className="text-3xl font-bold text-primary">{age.days}</p>
                        <p className="text-muted-foreground">Days</p>
                    </div>
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
