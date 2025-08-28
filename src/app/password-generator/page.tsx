"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Copy, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PasswordGeneratorPage() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const { toast } = useToast();

  const generatePassword = () => {
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    let charset = lower + upper;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;
    
    let newPassword = "";
    for (let i = 0; i < length; i++) {
      newPassword += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(newPassword);
  };
  
  const copyToClipboard = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      toast({
        title: "Copied to clipboard!",
        description: "Your new password has been copied.",
      });
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Password Generator</CardTitle>
        <CardDescription>
          Generate strong, secure, and random passwords.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-2">
            <Input value={password} readOnly placeholder="Your new password will appear here" className="flex-grow font-mono"/>
            <Button onClick={copyToClipboard} variant="outline" size="icon" aria-label="Copy password">
                <Copy />
            </Button>
            <Button onClick={generatePassword} size="icon" aria-label="Generate new password">
                <RefreshCw />
            </Button>
        </div>

        <div className="space-y-4">
            <div>
                <div className="flex justify-between items-center mb-2">
                    <Label htmlFor="length-slider">Password Length</Label>
                    <span className="font-semibold">{length}</span>
                </div>
                <Slider
                    id="length-slider"
                    min={8}
                    max={64}
                    step={1}
                    value={[length]}
                    onValueChange={(value) => setLength(value[0])}
                />
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="include-numbers" checked={includeNumbers} onCheckedChange={(checked) => setIncludeNumbers(Boolean(checked))} />
                <Label htmlFor="include-numbers">Include Numbers (e.g., 123456)</Label>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="include-symbols" checked={includeSymbols} onCheckedChange={(checked) => setIncludeSymbols(Boolean(checked))} />
                <Label htmlFor="include-symbols">Include Symbols (e.g., @#$%)</Label>
            </div>
        </div>
        
        <Button onClick={generatePassword} className="w-full">
          Generate Password
        </Button>
      </CardContent>
    </Card>
  );
}
