
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Calculator,
  Calendar,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  Sparkles,
  FolderKanban,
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
  BookText,
  Link as LinkIcon,
  ChefHat,
  PartyPopper,
  Share2,
  HeartPulse,
  Wallet,
  Scale,
  Clock,
  Pilcrow,
  CaseSensitive,
  ScanSearch,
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

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/photo-magic", label: "Photo Magic", icon: Edit },
  { href: "/doc-scanner", label: "Doc Scanner", icon: ScanLine },
  { href: "/document-saver", label: "Document Saver", icon: FolderArchive },
  { href: "/ai-story-generator", label: "AI Story Generator", icon: BookOpen },
  { href: "/age-calculator", label: "Age Calculator", icon: CakeSlice },
  { href: "/alarm", label: "Alarm & Timer", icon: BellRing },
  { href: "/bmi-calculator", label: "BMI Calculator", icon: ScanSearch },
  { href: "/calculator", label: "Calculator", icon: Calculator },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/case-converter", label: "Case Converter", icon: CaseSensitive },
  { href: "/color-picker", label: "Color Picker", icon: Palette },
  { href: "/currency-converter", label: "Currency Converter", icon: Banknote },
  { href: "/daily-diary", label: "Daily Diary", icon: BookText },
  { href: "/dictionary", label: "Dictionary", icon: BookA },
  { href: "/drawing-pad", label: "Drawing Pad", icon: Paintbrush },
  { href: "/expense-tracker", label: "Expense Tracker", icon: Wallet },
  { href: "/fitness-coach", label: "AI Fitness Coach", icon: HeartPulse },
  { href: "/flappy-bird", label: "Flappy Bird", icon: Bird },
  { href: "/homework-helper", label: "Homework Helper", icon: BookCopy },
  { href: "/grocery-list", label: "AI Grocery List", icon: ShoppingCart },
  { href: "/guess-the-number", label: "Guess The Number", icon: Target },
  { href: "/image-optimizer", label: "Image Optimizer", icon: ImageIcon },
  { href: "/joke-generator", label: "Joke Generator", icon: Smile },
  { href: "/json-formatter", label: "JSON Formatter", icon: Braces },
  { href: "/language-translator", label: "Language Translator", icon: Languages },
  { href: "/link-saver", label: "Link Saver", icon: LinkIcon },
  { href: "/markdown-editor", label: "Markdown Editor", icon: Edit },
  { href: "/memory-game", label: "Memory Game", icon: BrainCircuit },
  { href: "/motivation-generator", label: "Motivation Generator", icon: BrainCircuit },
  { href: "/password-generator", label: "Password Generator", icon: KeyRound },
  { href: "/pomodoro-timer", label: "Pomodoro Timer", icon: Clock },
  { href: "/qr-code-generator", label: "QR Code Generator", icon: QrCode },
  { href: "/recipe-suggester", label: "AI Chef", icon: ChefHat },
  { href: "/rock-paper-scissors", label: "Rock Paper Scissors", icon: Hand },
  { href: "/sudoku", label: "Sudoku", icon: Brain },
  { href: "/text-to-speech", label: "Text-to-Speech", icon: AudioLines },
  { href: "/tic-tac-toe", label: "Tic-Tac-Toe", icon: Gamepad2 },
  { href: "/to-do-list", label: "To-Do List", icon: ListTodo },
  { href: "/unit-converter", label: "Unit Converter", icon: Scale },
  { href: "/wish-enhancer", label: "Wish Enhancer", icon: PartyPopper },
  { href: "/word-counter", label: "Word Counter", icon: Pilcrow },
  { href: "/word-scramble", label: "Word Scramble", icon: SpellCheck },
  { href: "/word-to-pdf", label: "Word to PDF", icon: FileText },
];

export default function Navigation() {
  const pathname = usePathname();

  // Sort menu items alphabetically by label, keeping Dashboard at the top
  const sortedMenuItems = [
    menuItems.find(item => item.href === "/")!,
    ...menuItems
      .filter(item => item.href !== "/")
      .sort((a, b) => a.label.localeCompare(b.label))
  ];

  return (
    <>
      <SidebarHeader className="p-4">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Super Tools Home"
        >
          <LayoutDashboard className="h-7 w-7 text-primary" />
          <div className="group-data-[collapsible=icon]:hidden">
            <h2 className="text-lg font-bold tracking-tighter text-foreground">
              Super Tools
            </h2>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {sortedMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: "right" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
