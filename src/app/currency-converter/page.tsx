
"use client";

import { useState, useEffect, useMemo } from "react";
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
import { Banknote, ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock rates as we cannot fetch live data
const mockRates: Record<string, number> = {
  USD: 1,      // Base currency
  EUR: 0.92,
  JPY: 157.25,
  GBP: 0.78,
  AUD: 1.50,
  CAD: 1.37,
  CHF: 0.90,
  CNY: 7.24,
  INR: 83.54,
};

const currencies = Object.keys(mockRates);

export default function CurrencyConverterPage() {
  const [amount, setAmount] = useState("100");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState("");

  useEffect(() => {
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount)) {
      setConvertedAmount("");
      return;
    }
    const rateFrom = mockRates[fromCurrency];
    const rateTo = mockRates[toCurrency];
    const result = (numericAmount / rateFrom) * rateTo;
    setConvertedAmount(result.toFixed(2));
  }, [amount, fromCurrency, toCurrency]);

  const swapCurrencies = () => {
      setFromCurrency(toCurrency);
      setToCurrency(fromCurrency);
  }

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Banknote/> Currency Converter
        </CardTitle>
        <CardDescription>
          Convert between currencies with mock exchange rates.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row items-end gap-2 sm:gap-4">
            <div className="grid w-full gap-1.5">
                <Label htmlFor="from-currency">From</Label>
                 <Select onValueChange={setFromCurrency} value={fromCurrency}>
                    <SelectTrigger id="from-currency">
                        <SelectValue placeholder="From" />
                    </SelectTrigger>
                    <SelectContent>
                        {currencies.map(curr => (
                            <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <Input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg"
                />
            </div>
             <Button onClick={swapCurrencies} variant="ghost" size="icon" className="mb-2.5 flex-shrink-0">
                <ArrowRightLeft className="w-5 h-5 text-muted-foreground"/>
            </Button>
            <div className="grid w-full gap-1.5">
                <Label htmlFor="to-currency">To</Label>
                 <Select onValueChange={setToCurrency} value={toCurrency}>
                    <SelectTrigger id="to-currency">
                        <SelectValue placeholder="To" />
                    </SelectTrigger>
                    <SelectContent>
                        {currencies.map(curr => (
                            <SelectItem key={curr} value={curr}>{curr}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                 <Input value={convertedAmount} readOnly className="text-lg font-bold bg-muted" />
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
