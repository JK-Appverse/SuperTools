
"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Scale, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const conversionConfig = {
  Length: {
    Meter: 1,
    Kilometer: 1000,
    Centimeter: 0.01,
    Millimeter: 0.001,
    Mile: 1609.34,
    Yard: 0.9144,
    Foot: 0.3048,
    Inch: 0.0254,
  },
  Weight: {
    Gram: 1,
    Kilogram: 1000,
    Milligram: 0.001,
    Pound: 453.592,
    Ounce: 28.3495,
  },
  Temperature: {
    Celsius: (c: number) => c,
    Fahrenheit: (f: number) => (f - 32) * 5/9,
    Kelvin: (k: number) => k - 273.15,
  },
};

const tempConversionFromCelsius = {
    Celsius: (c: number) => c,
    Fahrenheit: (c: number) => (c * 9/5) + 32,
    Kelvin: (c: number) => c + 273.15,
}

type Category = keyof typeof conversionConfig;

export default function UnitConverterPage() {
  const [category, setCategory] = useState<Category>("Length");
  const [inputValue, setInputValue] = useState("1");
  const [fromUnit, setFromUnit] = useState("Meter");
  const [toUnit, setToUnit] = useState("Foot");
  
  const unitsForCategory = Object.keys(conversionConfig[category]);

  const handleCategoryChange = (newCategory: Category) => {
    setCategory(newCategory);
    const newUnits = Object.keys(conversionConfig[newCategory]);
    setFromUnit(newUnits[0]);
    setToUnit(newUnits[1]);
    setInputValue("1");
  };
  
  const outputValue = useMemo(() => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) return "";

    if (category === 'Temperature') {
        const fromFunc = conversionConfig.Temperature[fromUnit as keyof typeof conversionConfig.Temperature];
        const toFunc = tempConversionFromCelsius[toUnit as keyof typeof tempConversionFromCelsius];
        const valueInCelsius = fromFunc(value);
        return toFunc(valueInCelsius).toFixed(4);
    } else {
        const fromFactor = conversionConfig[category][fromUnit as keyof typeof conversionConfig.Length];
        const toFactor = conversionConfig[category][toUnit as keyof typeof conversionConfig.Length];
        const valueInBase = value * fromFactor;
        const result = valueInBase / toFactor;
        return result.toFixed(4);
    }
  }, [inputValue, fromUnit, toUnit, category]);

  const swapUnits = () => {
    const oldFrom = fromUnit;
    setFromUnit(toUnit);
    setToUnit(oldFrom);
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Scale className="w-6 h-6"/> Unit Converter
        </CardTitle>
        <CardDescription>
          Quickly convert between different units of measurement.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
            <Label htmlFor="category-select">Category</Label>
            <Select onValueChange={(val) => handleCategoryChange(val as Category)} value={category}>
                <SelectTrigger id="category-select">
                    <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                    {Object.keys(conversionConfig).map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>

        <div className="flex items-end gap-2 sm:gap-4">
            <div className="grid w-full gap-1.5">
                <Label htmlFor="from-unit">From</Label>
                <Select onValueChange={setFromUnit} value={fromUnit}>
                    <SelectTrigger id="from-unit">
                        <SelectValue placeholder="From" />
                    </SelectTrigger>
                    <SelectContent>
                        {unitsForCategory.map(unit => (
                            <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Input 
                    type="number" 
                    value={inputValue} 
                    onChange={(e) => setInputValue(e.target.value)}
                    className="text-lg"
                />
            </div>

            <Button onClick={swapUnits} variant="ghost" size="icon" className="mb-8 flex-shrink-0">
                <ArrowRightLeft className="w-5 h-5 text-muted-foreground"/>
            </Button>

            <div className="grid w-full gap-1.5">
                <Label htmlFor="to-unit">To</Label>
                 <Select onValueChange={setToUnit} value={toUnit}>
                    <SelectTrigger id="to-unit">
                        <SelectValue placeholder="To" />
                    </SelectTrigger>
                    <SelectContent>
                        {unitsForCategory.map(unit => (
                            <SelectItem key={unit} value={unit}>{unit}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Input value={outputValue} readOnly className="text-lg font-bold bg-muted" />
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
