"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Helper function to convert hex to rgb
const hexToRgb = (hex: string) => {
  let r = 0, g = 0, b = 0;
  if (hex.length == 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length == 7) {
    r = parseInt(hex[1] + hex[2], 16);
    g = parseInt(hex[3] + hex[4], 16);
    b = parseInt(hex[5] + hex[6], 16);
  }
  return { r, g, b };
};

// Helper function to convert rgb to hsl
const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}


export default function ColorPickerPage() {
  const [color, setColor] = useState("#60a5fa"); // A nice default blue
  const { toast } = useToast();

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  };
  
  const copyToClipboard = (text: string, format: string) => {
      navigator.clipboard.writeText(text);
      toast({
          title: "Copied!",
          description: `${format} color ${text} copied to clipboard.`,
      })
  }
  
  const rgb = hexToRgb(color);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  const shades = Array.from({ length: 9 }, (_, i) => {
      const lightness = 10 + i * 10;
      return `hsl(${hsl.h}, ${hsl.s}%, ${lightness}%)`;
  });

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Color Picker</CardTitle>
        <CardDescription>
          Select and copy colors with ease.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col items-center gap-4">
            <div className="relative w-48 h-48 rounded-full border-4 border-muted" style={{ backgroundColor: color }}/>
            <Input type="color" value={color} onChange={handleColorChange} className="w-24 h-12 p-1"/>
            <div className="w-full space-y-2">
                <ColorDisplay format="HEX" value={color} onCopy={() => copyToClipboard(color, "HEX")} />
                <ColorDisplay format="RGB" value={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} onCopy={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, "RGB")} />
                <ColorDisplay format="HSL" value={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} onCopy={() => copyToClipboard(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, "HSL")} />
            </div>
        </div>
        <div className="space-y-2">
            <h3 className="font-semibold">Shades</h3>
            <div className="grid grid-cols-3 gap-2">
                {shades.map((shade, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <div 
                            className="w-full h-16 rounded-md cursor-pointer hover:scale-105 transition-transform" 
                            style={{ backgroundColor: shade }}
                            onClick={() => copyToClipboard(shade, "HSL")}
                        />
                        <span className="text-xs text-muted-foreground">{`L: ${10 + i*10}%`}</span>
                    </div>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ColorDisplay({format, value, onCopy}: {format: string, value: string, onCopy: () => void}) {
    return (
        <div className="flex items-center gap-2">
            <span className="w-12 text-sm text-muted-foreground">{format}</span>
            <Input value={value} readOnly className="flex-grow font-mono"/>
            <Button onClick={onCopy} variant="ghost" size="icon">
                <Copy className="h-4 w-4"/>
            </Button>
        </div>
    )
}
