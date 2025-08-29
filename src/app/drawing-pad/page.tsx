
"use client";

import { useRef, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Paintbrush, Eraser, Trash2, Download } from "lucide-react";
import { Label } from "@/components/ui/label";

export default function DrawingPadPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const context = canvas.getContext("2d");
      if (context) {
        context.lineCap = "round";
        context.lineJoin = "round";
        contextRef.current = context;
      }
    }
  }, []);

  useEffect(() => {
    if (contextRef.current) {
        contextRef.current.strokeStyle = color;
        contextRef.current.lineWidth = lineWidth;
    }
  }, [color, lineWidth]);

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const { offsetX, offsetY } = getCoords(event);
    contextRef.current?.beginPath();
    contextRef.current?.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const finishDrawing = () => {
    contextRef.current?.closePath();
    setIsDrawing(false);
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = getCoords(event);
    contextRef.current?.lineTo(offsetX, offsetY);
    contextRef.current?.stroke();
  };
  
  const getCoords = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ('touches' in event) { // Touch event
        const rect = (event.target as HTMLCanvasElement).getBoundingClientRect();
        return { offsetX: event.touches[0].clientX - rect.left, offsetY: event.touches[0].clientY - rect.top };
    }
    // Mouse event
    return { offsetX: event.nativeEvent.offsetX, offsetY: event.nativeEvent.offsetY };
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (canvas && context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
  };
  
  const downloadImage = () => {
    const canvas = canvasRef.current;
    if(canvas) {
      const link = document.createElement('a');
      link.download = 'drawing.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Paintbrush/> Drawing Pad</CardTitle>
        <CardDescription>
          A simple pad to sketch your ideas.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-4 p-2 border rounded-lg bg-muted">
            <div className="grid gap-1.5">
                <Label htmlFor="color-picker">Color</Label>
                <Input id="color-picker" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-16 h-10 p-1"/>
            </div>
             <div className="grid gap-1.5">
                <Label htmlFor="line-width">Brush Size ({lineWidth}px)</Label>
                <Input id="line-width" type="range" min="1" max="50" value={lineWidth} onChange={(e) => setLineWidth(parseInt(e.target.value, 10))} className="w-32"/>
            </div>
            <div className="flex gap-2 self-end">
                <Button variant="outline" size="icon" onClick={() => setColor("#FFFFFF")}><Eraser/><span className="sr-only">Eraser</span></Button>
                <Button variant="outline" size="icon" onClick={clearCanvas}><Trash2/><span className="sr-only">Clear</span></Button>
                <Button variant="outline" size="icon" onClick={downloadImage}><Download/><span className="sr-only">Download</span></Button>
            </div>
        </div>
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="border rounded-lg bg-white w-full h-auto"
          onMouseDown={startDrawing}
          onMouseUp={finishDrawing}
          onMouseMove={draw}
          onMouseLeave={finishDrawing}
          onTouchStart={startDrawing}
          onTouchEnd={finishDrawing}
          onTouchMove={draw}
        />
      </CardContent>
    </Card>
  );
}
