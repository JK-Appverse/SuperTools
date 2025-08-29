
"use client";

import { useRef, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Paintbrush, Eraser, Trash2, Download, PaintBucket, Minus, RectangleHorizontal, Circle as CircleIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type ToolMode = "draw" | "fill" | "line" | "rectangle" | "circle";

export default function DrawingPadPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(5);
  const [toolMode, setToolMode] = useState<ToolMode>("draw");

  const [startPos, setStartPos] = useState<{ x: number; y: number } | null>(null);
  const [canvasSnapshot, setCanvasSnapshot] = useState<ImageData | null>(null);


  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      // Set initial canvas size based on container
      const container = canvas.parentElement;
      if (container) {
          canvas.width = container.clientWidth;
          canvas.height = container.clientHeight > 400 ? container.clientHeight : 600;
      }
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (context) {
        context.lineCap = "round";
        context.lineJoin = "round";
        contextRef.current = context;
        // Set a white background initially
        context.fillStyle = "#FFFFFF";
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, []);

  useEffect(() => {
    if (contextRef.current) {
        contextRef.current.strokeStyle = color;
        contextRef.current.fillStyle = color;
        contextRef.current.lineWidth = lineWidth;
        contextRef.current.globalCompositeOperation = "source-over";
    }
  }, [color, lineWidth]);

  const getCoords = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    if ('touches' in event) { // Touch event
        return { x: event.touches[0].clientX - rect.left, y: event.touches[0].clientY - rect.top };
    }
    // Mouse event
    return { x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY };
  }

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const coords = getCoords(event);
    if(toolMode === "fill"){
        floodFill(coords.x, coords.y);
        return;
    }
    
    setIsDrawing(true);
    setStartPos(coords);
    
    const ctx = contextRef.current!;
    const canvas = canvasRef.current!;
    setCanvasSnapshot(ctx.getImageData(0, 0, canvas.width, canvas.height));
    
    if (toolMode === 'draw') {
        ctx.beginPath();
        ctx.moveTo(coords.x, coords.y);
    }
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const currentCoords = getCoords(event);
    const ctx = contextRef.current!;

    if(canvasSnapshot) {
        ctx.putImageData(canvasSnapshot, 0, 0);
    }

    if (toolMode === 'draw') {
        ctx.lineTo(currentCoords.x, currentCoords.y);
        ctx.stroke();
    } else if (toolMode === 'line') {
        ctx.beginPath();
        ctx.moveTo(startPos!.x, startPos!.y);
        ctx.lineTo(currentCoords.x, currentCoords.y);
        ctx.stroke();
    } else if (toolMode === 'rectangle') {
        ctx.beginPath();
        ctx.strokeRect(startPos!.x, startPos!.y, currentCoords.x - startPos!.x, currentCoords.y - startPos!.y);
    } else if (toolMode === 'circle') {
        ctx.beginPath();
        const radius = Math.sqrt(Math.pow(currentCoords.x - startPos!.x, 2) + Math.pow(currentCoords.y - startPos!.y, 2));
        ctx.arc(startPos!.x, startPos!.y, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
  };

  const finishDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const currentCoords = getCoords(event);
    const ctx = contextRef.current!;

    // Restore snapshot before drawing final shape, to avoid drawing the preview line
    if (canvasSnapshot && toolMode !== 'draw') {
        ctx.putImageData(canvasSnapshot, 0, 0);
    }

    // Draw the final shape
    if (toolMode === 'line') {
        ctx.beginPath();
        ctx.moveTo(startPos!.x, startPos!.y);
        ctx.lineTo(currentCoords.x, currentCoords.y);
        ctx.stroke();
    } else if (toolMode === 'rectangle') {
        ctx.beginPath();
        ctx.strokeRect(startPos!.x, startPos!.y, currentCoords.x - startPos!.x, currentCoords.y - startPos!.y);
    } else if (toolMode === 'circle') {
        ctx.beginPath();
        const radius = Math.sqrt(Math.pow(currentCoords.x - startPos!.x, 2) + Math.pow(currentCoords.y - startPos!.y, 2));
        ctx.arc(startPos!.x, startPos!.y, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    setIsDrawing(false);
    setStartPos(null);
    setCanvasSnapshot(null);

    if (toolMode === 'draw') {
        ctx.closePath();
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (canvas && context) {
      context.fillStyle = "#FFFFFF";
      context.fillRect(0, 0, canvas.width, canvas.height);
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

  const hexToRgba = (hex: string) => {
    let r = 0, g = 0, b = 0, a = 255;
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16);
      g = parseInt(hex[2] + hex[2], 16);
      b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
      r = parseInt(hex[1] + hex[2], 16);
      g = parseInt(hex[3] + hex[4], 16);
      b = parseInt(hex[5] + hex[6], 16);
    }
    return {r, g, b, a};
  }

  const floodFill = (startX: number, startY: number) => {
    const ctx = contextRef.current;
    const canvas = canvasRef.current;
    if (!ctx || !canvas) return;

    const {r:fr, g:fg, b:fb} = hexToRgba(color);
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    const startPos = (Math.round(startY) * canvas.width + Math.round(startX)) * 4;
    const startR = data[startPos];
    const startG = data[startPos+1];
    const startB = data[startPos+2];
    
    if(fr === startR && fg === startG && fb === startB) return;

    const pixelStack = [[startX, startY]];

    while(pixelStack.length){
        const newPos = pixelStack.pop()!;
        const x = newPos[0];
        let y = newPos[1];

        let pixelPos = (y * canvas.width + x) * 4;
        
        while(y-- >= 0 && matchStartColor(pixelPos)){
            pixelPos -= canvas.width * 4;
        }
        pixelPos += canvas.width * 4;
        ++y;

        let reachLeft = false;
        let reachRight = false;
        while(y++ < canvas.height-1 && matchStartColor(pixelPos)){
            colorPixel(pixelPos);

            if(x > 0){
                if(matchStartColor(pixelPos - 4)){
                    if(!reachLeft){
                        pixelStack.push([x - 1, y]);
                        reachLeft = true;
                    }
                } else if(reachLeft){
                    reachLeft = false;
                }
            }
            
            if(x < canvas.width-1){
                if(matchStartColor(pixelPos + 4)){
                    if(!reachRight){
                        pixelStack.push([x + 1, y]);
                        reachRight = true;
                    }
                } else if(reachRight){
                    reachRight = false;
                }
            }
            pixelPos += canvas.width * 4;
        }
    }
    ctx.putImageData(imageData, 0, 0);

    function matchStartColor(pixelPos: number) {
        const r = data[pixelPos];
        const g = data[pixelPos+1];
        const b = data[pixelPos+2];
        return (r === startR && g === startG && b === startB);
    }
    
    function colorPixel(pixelPos: number) {
        data[pixelPos] = fr;
        data[pixelPos+1] = fg;
        data[pixelPos+2] = fb;
        data[pixelPos+3] = 255;
    }
  }


  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Paintbrush/> Drawing Pad</CardTitle>
        <CardDescription>
          A simple pad to sketch your ideas. Use the tools to draw, fill, and create shapes.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-4 p-2 border rounded-lg bg-muted">
            <div className="flex gap-2">
                 <Button variant={toolMode === 'draw' ? 'secondary' : 'outline'} size="icon" onClick={() => setToolMode("draw")}><Paintbrush/><span className="sr-only">Draw</span></Button>
                 <Button variant={toolMode === 'fill' ? 'secondary' : 'outline'} size="icon" onClick={() => setToolMode("fill")}><PaintBucket/><span className="sr-only">Fill</span></Button>
                 <Button variant={toolMode === 'line' ? 'secondary' : 'outline'} size="icon" onClick={() => setToolMode("line")}><Minus/><span className="sr-only">Line</span></Button>
                 <Button variant={toolMode === 'rectangle' ? 'secondary' : 'outline'} size="icon" onClick={() => setToolMode("rectangle")}><RectangleHorizontal/><span className="sr-only">Rectangle</span></Button>
                 <Button variant={toolMode === 'circle' ? 'secondary' : 'outline'} size="icon" onClick={() => setToolMode("circle")}><CircleIcon/><span className="sr-only">Circle</span></Button>
            </div>
            <div className="grid gap-1.5">
                <Label htmlFor="color-picker">Color</Label>
                <Input id="color-picker" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-16 h-10 p-1"/>
            </div>
             <div className="grid gap-1.5">
                <Label htmlFor="line-width">Brush Size ({lineWidth}px)</Label>
                <Input id="line-width" type="range" min="1" max="50" value={lineWidth} onChange={(e) => setLineWidth(parseInt(e.target.value, 10))} className="w-32" />
            </div>
            <div className="flex gap-2 self-end">
                <Button variant="outline" size="icon" onClick={() => { setToolMode('draw'); setColor("#FFFFFF"); }}><Eraser/><span className="sr-only">Eraser</span></Button>
                <Button variant="outline" size="icon" onClick={clearCanvas}><Trash2/><span className="sr-only">Clear</span></Button>
                <Button variant="outline" size="icon" onClick={downloadImage}><Download/><span className="sr-only">Download</span></Button>
            </div>
        </div>
        <div className="relative w-full h-[60vh] border rounded-lg overflow-hidden">
            <canvas
              ref={canvasRef}
              className={cn(
                "absolute top-0 left-0 bg-white w-full h-full",
                toolMode === 'draw' ? 'cursor-none' : 'cursor-crosshair', // Hide default cursor only for drawing
                "touch-none"
              )}
              style={{'--cursor-color': color} as React.CSSProperties}
              onMouseDown={startDrawing}
              onMouseUp={finishDrawing}
              onMouseMove={draw}
              onMouseLeave={finishDrawing}
              onTouchStart={startDrawing}
              onTouchEnd={finishDrawing}
              onTouchMove={draw}
            />
             {/* Custom cursor for desktop */}
            <div 
                className="pointer-events-none absolute hidden md:block rounded-full border"
                style={{
                    width: `${lineWidth}px`,
                    height: `${lineWidth}px`,
                    borderColor: 'black',
                    transform: `translate(-50%, -50%)`,
                    top: '-100px', // Initially hidden
                    left: '-100px',
                }}
                ref={ref => {
                    const canvas = canvasRef.current;
                    if (!canvas || !ref) return;
                    const moveHandler = (e: MouseEvent) => {
                        if (toolMode !== 'draw') {
                            ref.style.display = 'none';
                            return;
                        }
                        ref.style.display = 'block';
                        const rect = canvas.getBoundingClientRect();
                        ref.style.left = `${e.clientX - rect.left}px`;
                        ref.style.top = `${e.clientY - rect.top}px`;
                    };
                    const leaveHandler = () => {
                        ref.style.display = 'none';
                    }
                    const enterHandler = () => {
                         if (toolMode === 'draw') {
                            ref.style.display = 'block';
                         }
                    }
                    canvas.addEventListener('mousemove', moveHandler);
                    canvas.addEventListener('mouseleave', leaveHandler);
                    canvas.addEventListener('mouseenter', enterHandler);
                }}
            ></div>
        </div>
      </CardContent>
    </Card>
  );
}

    