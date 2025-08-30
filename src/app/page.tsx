
"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calculator,
  Calendar,
  FileText,
  Image as ImageIcon,
  Sparkles,
  QrCode,
  KeyRound,
  Braces,
  Palette,
  AudioLines,
  Languages,
  Quote,
  Smile,
  Gamepad2,
  ShoppingCart,
  BellRing,
  Search,
  Wand2,
  Loader2,
  Heart,
  Star,
  BookText,
  Link2,
  ChefHat,
  PartyPopper,
  HeartPulse,
  Wallet,
  Scale,
  type LucideIcon,
  Clock,
  CaseSensitive,
  ScanSearch,
  Pilcrow,
  FileAxis3d,
  CakeSlice,
  Paintbrush,
  ListTodo,
  Hand,
  Target,
  BrainCircuit,
  SpellCheck,
  BookCopy,
  BookOpen,
  BookA,
  Banknote,
  Bird,
  Brain,
  Edit,
  FolderArchive,
  ScanLine,
} from "lucide-react";
import { suggestTool } from "@/ai/flows/tool-suggester";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Tool {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  category: string;
}

const tools: Tool[] = [
   {
    href: "/photo-magic",
    title: "Photo Magic",
    description: "Edit photos with filters, text, and AI enhancement.",
    icon: Edit,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    category: "AI Tools",
  },
   {
    href: "/doc-scanner",
    title: "Doc Scanner",
    description: "Capture documents with your camera and convert to PDF.",
    icon: ScanLine,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    category: "Productivity",
  },
   {
    href: "/document-saver",
    title: "Document Saver",
    description: "Securely save and manage your important documents.",
    icon: FolderArchive,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    category: "Productivity",
  },
  {
    href: "/homework-helper",
    title: "Homework Helper",
    description: "Get answers to questions by photo or text.",
    icon: BookCopy,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    category: "AI Tools",
  },
  {
    href: "/grocery-list",
    title: "AI Grocery List",
    description: "Plan your shopping with AI-powered suggestions.",
    icon: ShoppingCart,
    color: "text-sky-500",
    bgColor: "bg-sky-500/10",
    category: "AI Tools",
  },
  {
    href: "/recipe-suggester",
    title: "AI Chef: Recipe Suggester",
    description: "Get recipe ideas based on your ingredients.",
    icon: ChefHat,
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
    category: "AI Tools",
  },
  {
    href: "/wish-enhancer",
    title: "AI Wish Enhancer",
    description: "Turn simple wishes into memorable messages.",
    icon: PartyPopper,
    color: "text-fuchsia-500",
    bgColor: "bg-fuchsia-500/10",
    category: "AI Tools",
  },
  {
    href: "/fitness-coach",
    title: "AI Fitness Coach",
    description: "Get personalized workout plans from AI.",
    icon: HeartPulse,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    category: "AI Tools",
  },
  {
    href: "/motivation-generator",
    title: "Motivation Generator",
    description: "Get inspired with AI-generated motivational quotes.",
    icon: BrainCircuit,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    category: "AI Tools",
  },
  {
    href: "/joke-generator",
    title: "Joke Generator",
    description: "Get a random AI-generated joke.",
    icon: Smile,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    category: "AI Tools",
  },
   {
    href: "/ai-story-generator",
    title: "AI Story Generator",
    description: "Create a short story from a single word.",
    icon: BookOpen,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    category: "AI Tools",
  },
  {
    href: "/calculator",
    title: "Calculator",
    description: "For all your basic arithmetic needs.",
    icon: Calculator,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    category: "Calculators & Converters",
  },
  {
    href: "/unit-converter",
    title: "Unit Converter",
    description: "Convert units for length, weight, and more.",
    icon: Scale,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    category: "Calculators & Converters",
  },
    {
    href: "/currency-converter",
    title: "Currency Converter",
    description: "Convert between different world currencies.",
    icon: Banknote,
    color: "text-emerald-600",
    bgColor: "bg-emerald-600/10",
    category: "Calculators & Converters",
  },
  {
    href: "/bmi-calculator",
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index.",
    icon: ScanSearch,
    color: "text-blue-600",
    bgColor: "bg-blue-600/10",
    category: "Calculators & Converters",
  },
  {
    href: "/age-calculator",
    title: "Age Calculator",
    description: "Find out your exact age from your birth date.",
    icon: CakeSlice,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    category: "Calculators & Converters",
  },
   {
    href: "/tic-tac-toe",
    title: "Tic-Tac-Toe",
    description: "Play a classic game of Tic-Tac-Toe.",
    icon: Gamepad2,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    category: "Games",
  },
  {
    href: "/flappy-bird",
    title: "Flappy Bird",
    description: "A fun and challenging classic arcade game.",
    icon: Bird,
    color: "text-sky-400",
    bgColor: "bg-sky-400/10",
    category: "Games",
  },
  {
    href: "/sudoku",
    title: "Sudoku",
    description: "A logic-based number-placement puzzle.",
    icon: Brain,
    color: "text-purple-600",
    bgColor: "bg-purple-600/10",
    category: "Games",
  },
  {
    href: "/word-to-pdf",
    title: "Word to PDF",
    description: "Effortlessly convert Word documents to PDF.",
    icon: FileText,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    category: "File Tools",
  },
  {
    href: "/image-optimizer",
    title: "Image Optimizer",
    description: "Reduce image file sizes without losing quality.",
    icon: ImageIcon,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    category: "File Tools",
  },
  {
    href: "/qr-code-generator",
    title: "QR Code Generator",
    description: "Create QR codes for URLs, text, and more.",
    icon: QrCode,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    category: "Generators",
  },
  {
    href: "/password-generator",
    title: "Password Generator",
    description: "Generate strong, secure, and random passwords.",
    icon: KeyRound,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    category: "Generators",
  },
    {
    href: "/rock-paper-scissors",
    title: "Rock Paper Scissors",
    description: "Play the classic game against the computer.",
    icon: Hand,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    category: "Games",
  },
  {
    href: "/json-formatter",
    title: "JSON Formatter",
    description: "Format and validate your JSON data.",
    icon: Braces,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    category: "Developer Tools",
  },
  {
    href: "/markdown-editor",
    title: "Markdown Editor",
    description: "Write and preview Markdown text in real-time.",
    icon: FileAxis3d,
    color: "text-gray-600",
    bgColor: "bg-gray-600/10",
    category: "Developer Tools",
  },
  {
    href: "/text-to-speech",
    title: "Text-to-Speech",
    description: "Convert written text into spoken audio.",
    icon: AudioLines,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    category: "Content Tools",
  },
  {
    href: "/color-picker",
    title: "Color Picker",
    description: "Select and copy colors with ease.",
    icon: Palette,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    category: "Content Tools",
  },
  {
    href: "/guess-the-number",
    title: "Guess The Number",
    description: "A fun number guessing game to test your luck.",
    icon: Target,
    color: "text-lime-600",
    bgColor: "bg-lime-600/10",
    category: "Games",
  },
  {
    href: "/language-translator",
    title: "Language Translator",
    description: "Translate text between different languages.",
    icon: Languages,
    color: "text-lime-500",
    bgColor: "bg-lime-500/10",
    category: "Content Tools",
  },
  {
    href: "/word-counter",
    title: "Word Counter",
    description: "Count words and characters in your text.",
    icon: Pilcrow,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    category: "Content Tools",
  },
  {
    href: "/case-converter",
    title: "Case Converter",
    description: "Switch text between different letter cases.",
    icon: CaseSensitive,
    color: "text-green-600",
    bgColor: "bg-green-600/10",
    category: "Content Tools",
  },
  {
    href: "/memory-game",
    title: "Memory Game",
    description: "Test your memory by matching pairs of cards.",
    icon: BrainCircuit,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    category: "Games",
  },
  {
    href: "/drawing-pad",
    title: "Drawing Pad",
    description: "A simple canvas to sketch your ideas.",
    icon: Paintbrush,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    category: "Content Tools",
  },
  {
    href: "/calendar",
    title: "Calendar",
    description: "Keep track of your schedule and events.",
    icon: Calendar,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    category: "Productivity",
  },
  {
    href: "/alarm",
    title: "Alarm & Timer",
    description: "Set alarms and run countdown timers.",
    icon: BellRing,
    color: "text-red-600",
    bgColor: "bg-red-600/10",
    category: "Productivity",
  },
  {
    href: "/dictionary",
    title: "Dictionary",
    description: "Look up definitions, pronunciations, and examples.",
    icon: BookA,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    category: "Productivity",
  },
  {
    href: "/word-scramble",
    title: "Word Scramble",
    description: "Unscramble the letters to find the hidden word.",
    icon: SpellCheck,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    category: "Games",
  },
  {
    href: "/daily-diary",
    title: "Daily Diary",
    description: "Keep a private journal of your thoughts.",
    icon: BookText,
    color: "text-stone-500",
    bgColor: "bg-stone-500/10",
    category: "Productivity",
  },
  {
    href: "/link-saver",
    title: "Link Saver",
    description: "Save and organize your important links.",
    icon: Link2,
    color: "text-violet-500",
    bgColor: "bg-violet-500/10",
    category: "Productivity",
  },
  {
    href: "/expense-tracker",
    title: "Expense Tracker",
    description: "Track your daily expenses and manage budget.",
    icon: Wallet,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    category: "Productivity",
  },
  {
    href: "/pomodoro-timer",
    title: "Pomodoro Timer",
    description: "Boost your focus with this classic timer.",
    icon: Clock,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    category: "Productivity",
  },
  {
    href: "/to-do-list",
    title: "To-Do List",
    description: "Organize your tasks and stay productive.",
    icon: ListTodo,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    category: "Productivity",
  },
];

const toolCategories = [
  "All Categories",
  ...Array.from(new Set(tools.map((tool) => tool.category))),
];

const AiSuggestion = ({ query }: { query: string }) => {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestion = async () => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const toolNames = tools.map(t => t.title);
      const result = await suggestTool({ query, availableTools: toolNames });
      if (result.suggestion) {
        setSuggestion(result.suggestion);
      }
    } catch (error) {
      console.error("Failed to get AI suggestion:", error);
      toast({
        variant: "destructive",
        title: "Suggestion Failed",
        description: "Could not get an AI suggestion. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedTool = useMemo(() => {
    return tools.find(tool => tool.title === suggestion);
  }, [suggestion]);

  return (
    <Card className="bg-muted/50 text-center">
      <CardHeader>
        <CardTitle>No Tools Found</CardTitle>
        <CardDescription>
          We couldn't find a tool matching your search. Maybe AI can help?
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!suggestion && (
          <Button onClick={handleSuggestion} disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Thinking...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Suggest a tool for "{query}"
              </>
            )}
          </Button>
        )}
        {suggestedTool && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm">Based on your search, we suggest:</p>
            <Link href={suggestedTool.href} className="w-full sm:w-auto">
              <Button variant="outline" className="w-full border-primary border-2 shadow-lg">
                <suggestedTool.icon className={`mr-2 h-5 w-5 ${suggestedTool.color}`} />
                {suggestedTool.title}
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [favorites, setFavorites] = useState<string[]>([]);
  const { toast } = useToast();
  
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem("favoriteTools");
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.error("Failed to load favorites:", error);
    }
  }, []);

  const handleToggleFavorite = (toolHref: string) => {
    const tool = tools.find(t => t.href === toolHref);
    if (!tool) return;

    const isFavorite = favorites.includes(toolHref);
    const newFavorites = isFavorite
        ? favorites.filter(href => href !== toolHref)
        : [...favorites, toolHref];

    setFavorites(newFavorites);
    
    try {
      localStorage.setItem("favoriteTools", JSON.stringify(newFavorites));
    } catch (error) {
       console.error("Failed to save favorites:", error);
    }

    if (isFavorite) {
      toast({
          title: "Removed from Favorites",
          description: `${tool.title} has been removed from your favorites.`,
      });
    } else {
      toast({
          title: "Added to Favorites!",
          description: `${tool.title} has been added to your favorites.`,
      });
    }
  };


  const filteredTools = useMemo(() => {
    let toolsToShow = tools;

    if (activeTab === "favorites") {
      toolsToShow = toolsToShow.filter((tool) =>
        favorites.includes(tool.href)
      );
    }

    if (selectedCategory !== "All Categories") {
      toolsToShow = toolsToShow.filter(
        (tool) => tool.category === selectedCategory
      );
    }
    
    if (searchTerm) {
        return toolsToShow.filter(
          (tool) =>
            tool.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // Sort tools to ensure consistent order
    return toolsToShow.sort((a, b) => a.title.localeCompare(b.title));

  }, [searchTerm, activeTab, favorites, selectedCategory]);

  return (
    <div className="flex flex-col gap-8">
       <div className="text-center py-4">
        <div className="text-4xl font-extrabold tracking-tight lg:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent animate-gradient">
          50+ AI & Daily Use Tools
        </div>
        <p className="text-muted-foreground mt-2 text-lg">
          Completely Free. Built for You.
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/80" />
          <Input
            type="search"
            placeholder="Search for a tool"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 py-6 text-base text-white placeholder:text-white/80 bg-gradient-to-r from-primary to-accent shadow-lg border-0 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/80"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-64 mx-auto text-white bg-gradient-to-r from-primary to-accent shadow-lg border-0 focus:ring-2 focus:ring-offset-2 focus:ring-white/80">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            {toolCategories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto">
          <TabsTrigger value="all">All Tools</TabsTrigger>
          <TabsTrigger value="favorites">
            <Star className="mr-2 h-4 w-4 text-yellow-400"/>
            Favorites
          </TabsTrigger>
        </TabsList>
      </Tabs>


      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <Card key={tool.href} className="group relative transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:border-primary">
               <Button 
                size="icon" 
                variant="ghost" 
                className="absolute top-2 right-2 z-10 rounded-full h-8 w-8 hover:bg-rose-500/20"
                onClick={(e) => {
                    e.preventDefault();
                    handleToggleFavorite(tool.href);
                }}
               >
                 <Heart className={cn("h-5 w-5 text-gray-400 transition-all", favorites.includes(tool.href) && "fill-rose-500 text-rose-500")}/>
               </Button>
               <Link href={tool.href} className="block h-full">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`${tool.bgColor} p-3 rounded-lg`}>
                      <tool.icon className={`w-6 h-6 ${tool.color}`} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{tool.title}</CardTitle>
                      <CardDescription className="mt-1">
                        {tool.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Link>
            </Card>
          ))}
        </div>
      ) : (
        searchTerm ? <AiSuggestion query={searchTerm} /> : (
            <Card className="text-center py-12">
                <CardHeader>
                    <CardTitle>No Tools Found</CardTitle>
                    <CardDescription>
                      {activeTab === 'favorites' ? "You haven't added any favorites yet." : `No tools found in the "${selectedCategory}" category.`}
                    </CardDescription>
                </CardHeader>
            </Card>
        )
      )}
    </div>
  );
}
