
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles, Flag, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { generateGoalPlan } from "@/ai/flows/goal-achiever";
import { GoalAchieverOutput } from "@/ai/flows/goal-achiever.schema";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const languages = ["English", "Hindi", "Spanish", "French", "German"];
const timeframes = ["1 Week", "1 Month", "3 Months", "6 Months", "1 Year"];

export default function GoalAchieverPage() {
  const [goal, setGoal] = useState("");
  const [timeframe, setTimeframe] = useState("3 Months");
  const [language, setLanguage] = useState("English");
  const [plan, setPlan] = useState<GoalAchieverOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGeneratePlan = async () => {
     if (!goal.trim()) {
      toast({
        variant: "destructive",
        title: "Goal Required",
        description: "Please enter a goal you want to achieve.",
      });
      return;
    }
    
    setIsGenerating(true);
    setPlan(null);
    try {
      const result = await generateGoalPlan({ goal, timeframe, language });
      setPlan(result);
      toast({
        title: "Your Plan is Ready!",
        description: "Let's start working towards your goal.",
      });
    } catch (error) {
      console.error("Failed to generate goal plan:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flag className="w-6 h-6 text-primary" />
            AI Goal Achiever
          </CardTitle>
          <CardDescription>
            Tell the AI your goal, and it will generate a step-by-step plan for you to follow.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="sm:col-span-2 md:col-span-1">
            <Label htmlFor="goal-input">Your Goal</Label>
            <Input
              id="goal-input"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Learn to play the guitar"
              disabled={isGenerating}
            />
          </div>
          <div>
            <Label htmlFor="timeframe-select">Timeframe</Label>
            <Select onValueChange={setTimeframe} defaultValue={timeframe} disabled={isGenerating}>
              <SelectTrigger id="timeframe-select">
                <SelectValue placeholder="Select Timeframe" />
              </SelectTrigger>
              <SelectContent>
                {timeframes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
           <div>
            <Label htmlFor="language-select">Language</Label>
            <Select onValueChange={setLanguage} defaultValue={language} disabled={isGenerating}>
              <SelectTrigger id="language-select">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                {languages.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleGeneratePlan} className="w-full" disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating Your Plan...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Create My Plan
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      {isGenerating && (
        <Card className="flex items-center justify-center p-12">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </Card>
      )}

      {plan && (
        <Card>
            <CardHeader>
                <CardTitle>{plan.planTitle}</CardTitle>
                <CardDescription>{plan.planDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {plan.steps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                       <div className="flex flex-col items-center">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">{index + 1}</div>
                          {index < plan.steps.length - 1 && <div className="w-0.5 flex-1 bg-border my-2"/>}
                       </div>
                       <div className="flex-1 pb-6">
                           <p className="font-bold text-sm text-primary">{step.duration}</p>
                           <h3 className="font-semibold text-lg">{step.title}</h3>
                           <p className="mt-1 text-muted-foreground text-sm">{step.description}</p>
                       </div>
                    </div>
                ))}
            </CardContent>
        </Card>
      )}
    </div>
  );
}

    