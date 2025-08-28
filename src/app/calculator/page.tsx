"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CalculatorPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleButtonClick = (value: string) => {
    if (value === "=") {
      try {
        const evalResult = new Function('return ' + input)();
        setResult(String(evalResult));
      } catch (error) {
        setResult("Error");
      }
    } else if (value === "C") {
      setInput("");
      setResult("");
    } else if (value === "DEL") {
      setInput((prev) => prev.slice(0, -1));
    } else {
      setInput((prev) => prev + value);
    }
  };

  const buttons = [
    "C", "DEL", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "00", "0", ".", "=",
  ];

  const getButtonVariant = (btn: string): "default" | "secondary" | "outline" | "primary" => {
    if (["/", "*", "-", "+", "="].includes(btn)) return "primary";
    if (["C", "DEL", "%"].includes(btn)) return "secondary";
    return "outline";
  };
  
  return (
    <div className="flex justify-center items-center h-full">
      <Card className="w-full max-w-sm shadow-2xl">
        <CardHeader>
          <CardTitle>Calculator</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted rounded-lg p-4 mb-4 text-right">
            <div className="text-muted-foreground text-lg break-all">{input || "0"}</div>
            <div className="text-foreground text-3xl font-bold break-all">{result || ""}</div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {buttons.map((btn) => (
              <Button
                key={btn}
                onClick={() => handleButtonClick(btn)}
                variant={getButtonVariant(btn)}
                className={cn(
                  "text-xl h-16",
                  btn === "=" && "col-span-1 bg-accent hover:bg-accent/90"
                )}
              >
                {btn}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
