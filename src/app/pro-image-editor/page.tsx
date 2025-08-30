
"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileUp, FileDown, Loader2, Sparkles, Wand2, Edit, Trash2, SlidersHorizontal, Camera, Crop, Type, Sticker, RotateCcw, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { enhanceImage } from "@/ai/flows/enhance-image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const filters = [
    { name: 'None', style: {} },
    { name: 'Grayscale', style: { filter: 'grayscale(100%)' } },
    { name: 'Sepia', style: { filter: 'sepia(100%)' } },
    { name: 'Invert', style: { filter: 'invert(100%)' } },
    { name: 'Vintage', style: { filter: 'sepia(60%) contrast(110%) brightness(90%)' } },
    { name: 'Cool', style: { filter: 'saturate(150%) contrast(120%)' } },
]

type Adjustments = {
    brightness: number;
    contrast: number;
    saturate: number;
}

const defaultAdjustments: Adjustments = {
    brightness: 100,
    contrast: 100,
    saturate: 100,
};

export default function ProImageEditorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingMessage, setProcessingMessage] = useState("Processing...");
  const [editedImageUri, setEditedImageUri] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('None');
  const [adjustments, setAdjustments] = useState<Adjustments>(defaultAdjustments);
  const [stagedAdjustments, setStagedAdjustments] = useState<Adjustments>(defaultAdjustments);

  const { toast } = useToast();
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const originalImageUri = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file]
  );
  
  const displayImageUri = editedImageUri || originalImageUri;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      resetAllEdits();
    }
  };

  const handleAiAction = async (action: 'enhance' | 'remove_bg') => {
    if (!displayImageUri) return;

    setIsProcessing(true);
    setProcessingMessage(action === 'enhance' ? "Enhancing with AI..." : "Removing background...");
    try {
      const result = await enhanceImage({ 
        imageUri: displayImageUri,
        task: action
      });
      setEditedImageUri(result.enhancedImageUri);
      toast({
        title: "Success!",
        description: `Your image has been processed.`,
      });
    } catch (error) {
      console.error(`Image processing failed for action: ${action}`, error);
      toast({
        variant: "destructive",
        title: "Processing Failed",
        description: "Something went wrong. Please try another image.",
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleDownload = () => {
    applyAllEditsToCanvas(true);
    const canvas = canvasRef.current;
    if(!canvas) return;

    const uriToDownload = canvas.toDataURL('image/png');

    const link = document.createElement('a');
    link.href = uriToDownload;
    link.download = `edited-${file?.name || 'image.png'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const resetAll = () => {
    setFile(null);
    if (originalImageUri) {
      URL.revokeObjectURL(originalImageUri);
    }
    resetAllEdits();
  };
  
  const resetAllEdits = () => {
    setEditedImageUri(null);
    setActiveFilter('None');
    setAdjustments(defaultAdjustments);
    setStagedAdjustments(defaultAdjustments);
    setIsProcessing(false);
  }

  const resetToOriginal = () => {
      resetAllEdits();
      toast({ title: "Edits Reset", description: "All changes have been reverted."})
  }

  const applyAllEditsToCanvas = (forDownload = false) => {
    const canvas = canvasRef.current;
    const image = imageRef.current;

    if (canvas && image) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
            canvas.width = image.naturalWidth;
            canvas.height = image.naturalHeight;

            const filterStyle = filters.find(f => f.name === activeFilter)?.style.filter || 'none';
            const adjustmentStyle = `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturate}%)`;
            
            ctx.filter = `${filterStyle} ${adjustmentStyle}`;
            ctx.drawImage(image, 0, 0);

            if (!forDownload) {
              setEditedImageUri(canvas.toDataURL());
            }
        }
    }
  };
  
  const applyStagedChanges = () => {
      setAdjustments(stagedAdjustments);
      toast({ title: "Adjustments Applied", description: "Your changes have been saved to the image." });
  }

  // Generate the dynamic style for the image preview
  const previewStyle: React.CSSProperties = {
    filter: `
      ${filters.find(f => f.name === activeFilter)?.style.filter || ''}
      brightness(${stagedAdjustments.brightness}%)
      contrast(${stagedAdjustments.contrast}%)
      saturate(${stagedAdjustments.saturate}%)
    `.trim(),
  };

  useEffect(() => {
    applyAllEditsToCanvas();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFilter, adjustments]);


  return (
    <Card className="max-w-5xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Edit /> Pro Image Editor</CardTitle>
        <CardDescription>
          Upload an image to start editing with a suite of powerful tools.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!originalImageUri && (
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/50 rounded-lg p-12 text-center">
            <FileUp className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="mb-2 text-muted-foreground">Upload an image to start editing</p>
            <Input id="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
            <Button asChild variant="outline">
              <label htmlFor="file-upload">Browse Image</label>
            </Button>
          </div>
        )}

        {originalImageUri && (
          <div className="space-y-4">
            <div className="relative w-full h-[50vh] rounded-lg overflow-hidden border bg-muted flex items-center justify-center">
              {isProcessing && 
                <div className="absolute z-20 flex flex-col items-center gap-2 text-white bg-black/50 p-4 rounded-lg">
                  <Loader2 className="w-8 h-8 animate-spin" />
                  <p>{processingMessage}</p>
                </div>
              }
               {displayImageUri && 
                  <Image 
                    ref={imageRef}
                    src={originalImageUri} // Always use original for manipulations
                    alt="Image Preview" 
                    fill
                    className={cn(
                        "object-contain transition-all",
                        isProcessing ? 'opacity-50' : '',
                    )}
                    style={previewStyle}
                    crossOrigin="anonymous"
                  />
               }
               <canvas ref={canvasRef} className="hidden" />
               <div className="absolute top-2 right-2 z-10 flex gap-2">
                 <Button onClick={resetToOriginal} disabled={!editedImageUri && activeFilter === 'None' && JSON.stringify(adjustments) === JSON.stringify(defaultAdjustments)} size="sm" variant="secondary" className="bg-black/50 text-white hover:bg-black/70">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset Edits
                  </Button>
               </div>
            </div>
            
            <Tabs defaultValue="filters" className="w-full">
              <ScrollArea className="w-full whitespace-nowrap rounded-md border">
                <TabsList className="inline-flex h-auto p-1">
                    <TabsTrigger value="filters"><Camera className="sm:mr-2"/>Filters</TabsTrigger>
                    <TabsTrigger value="adjust"><SlidersHorizontal className="sm:mr-2"/>Adjust</TabsTrigger>
                    <TabsTrigger value="bg_remover"><Wand2 className="sm:mr-2"/>BG Remover</TabsTrigger>
                    <TabsTrigger value="crop" disabled><Crop className="sm:mr-2"/>Crop</TabsTrigger>
                    <TabsTrigger value="text" disabled><Type className="sm:mr-2"/>Text</TabsTrigger>
                    <TabsTrigger value="stickers" disabled><Sticker className="sm:mr-2"/>Stickers</TabsTrigger>
                </TabsList>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
              
               <TabsContent value="filters" className="mt-4">
                 <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex space-x-4 pb-4">
                    {filters.map(filter => (
                        <div key={filter.name} className="flex flex-col items-center gap-2 cursor-pointer" onClick={() => setActiveFilter(filter.name)}>
                           <div className={cn("w-20 h-20 rounded-md overflow-hidden bg-muted border-2", activeFilter === filter.name ? 'border-primary' : 'border-transparent')}>
                              <Image src={originalImageUri} alt={filter.name} width={80} height={80} className="object-cover w-full h-full" style={filter.style}/>
                           </div>
                            <span className="text-xs font-medium">{filter.name}</span>
                        </div>
                    ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                 </ScrollArea>
               </TabsContent>
                <TabsContent value="adjust" className="mt-4 p-4 border rounded-lg">
                    <div className="space-y-4">
                        <div className="grid gap-2">
                           <Label htmlFor="brightness">Brightness</Label>
                           <Slider id="brightness" value={[stagedAdjustments.brightness]} onValueChange={(v) => setStagedAdjustments(s => ({...s, brightness: v[0]}))} min={0} max={200} step={1} />
                        </div>
                        <div className="grid gap-2">
                           <Label htmlFor="contrast">Contrast</Label>
                           <Slider id="contrast" value={[stagedAdjustments.contrast]} onValueChange={(v) => setStagedAdjustments(s => ({...s, contrast: v[0]}))} min={0} max={200} step={1} />
                        </div>
                        <div className="grid gap-2">
                           <Label htmlFor="saturation">Saturation</Label>
                           <Slider id="saturation" value={[stagedAdjustments.saturate]} onValueChange={(v) => setStagedAdjustments(s => ({...s, saturate: v[0]}))} min={0} max={200} step={1} />
                        </div>
                    </div>
                    <div className="flex justify-end mt-4">
                        <Button onClick={applyStagedChanges} size="sm"><Check className="mr-2"/>Apply Adjustments</Button>
                    </div>
                </TabsContent>
                <TabsContent value="bg_remover" className="mt-4 p-4 border rounded-lg text-center space-y-4">
                  <p className="text-sm text-muted-foreground">This AI tool will automatically remove the background from your image.</p>
                  <Button onClick={() => handleAiAction('remove_bg')} disabled={isProcessing}>
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Wand2 className="mr-2 h-4 w-4" />}
                    Remove Background
                  </Button>
                  <Button className="ml-2" onClick={() => handleAiAction('enhance')} disabled={isProcessing}>
                    {isProcessing ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
                    Auto Enhance
                  </Button>
                </TabsContent>
               <TabsContent value="crop" className="mt-4 text-center text-muted-foreground p-4 border rounded-lg">Coming Soon!</TabsContent>
               <TabsContent value="text" className="mt-4 text-center text-muted-foreground p-4 border rounded-lg">Coming Soon!</TabsContent>
               <TabsContent value="stickers" className="mt-4 text-center text-muted-foreground p-4 border rounded-lg">Coming Soon!</TabsContent>
            </Tabs>
          </div>
        )}
      </CardContent>
      {originalImageUri && (
        <CardFooter className="flex-col sm:flex-row gap-2 pt-6 border-t">
          <Button onClick={resetAll} variant="destructive" className="w-full">
            <Trash2 className="mr-2 h-4 w-4" />
            Remove Image
          </Button>
          <Button onClick={handleDownload} className="w-full">
              <FileDown className="mr-2 h-4 w-4" />
              Download Image
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
