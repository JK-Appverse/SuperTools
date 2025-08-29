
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
  BookOpen,
  FileAxis3d,
  Clock,
  Pilcrow,
  CaseSensitive,
  ScanSearch,
  CakeSlice,
  Link2,
  Paintbrush,
} from "lucide-react";

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/calculator", label: "Calculator", icon: Calculator },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/word-to-pdf", label: "Word to PDF", icon: FileText },
  { href: "/image-optimizer", label: "Image Optimizer", icon: ImageIcon },
  { href: "/ai-image-enhancer", label: "AI Image Enhancer", icon: Sparkles },
  { href: "/qr-code-generator", label: "QR Code Generator", icon: QrCode },
  { href: "/password-generator", label: "Password Generator", icon: KeyRound },
  { href: "/json-formatter", label: "JSON Formatter", icon: Braces },
  { href: "/text-to-speech", label: "Text-to-Speech", icon: AudioLines },
  { href: "/color-picker", label: "Color Picker", icon: Palette },
  { href: "/language-translator", label: "Language Translator", icon: Languages },
  { href: "/quote-generator", label: "Quote Generator", icon: Quote },
  { href: "/joke-generator", label: "Joke Generator", icon: Smile },
  { href: "/tic-tac-toe", label: "Tic-Tac-Toe", icon: Gamepad2 },
  { href: "/grocery-list", label: "AI Grocery List", icon: ShoppingCart },
  { href: "/alarm", label: "Alarm & Timer", icon: BellRing },
  { href: "/daily-diary", label: "Daily Diary", icon: BookText },
  { href: "/link-saver", label: "Link Saver", icon: LinkIcon },
  { href: "/recipe-suggester", label: "AI Chef", icon: ChefHat },
  { href: "/wish-enhancer", label: "Wish Enhancer", icon: PartyPopper },
  { href: "/fitness-coach", label: "AI Fitness Coach", icon: HeartPulse },
  { href: "/expense-tracker", label: "Expense Tracker", icon: Wallet },
  { href: "/unit-converter", label: "Unit Converter", icon: Scale },
  { href: "/ai-story-generator", label: "AI Story Generator", icon: BookOpen },
  { href: "/markdown-editor", label: "Markdown Editor", icon: FileAxis3d },
  { href: "/pomodoro-timer", label: "Pomodoro Timer", icon: Clock },
  { href: "/word-counter", label: "Word Counter", icon: Pilcrow },
  { href: "/case-converter", label: "Case Converter", icon: CaseSensitive },
  { href: "/bmi-calculator", label: "BMI Calculator", icon: ScanSearch },
  { href: "/age-calculator", label: "Age Calculator", icon: CakeSlice },
  { href: "/url-shortener", label: "URL Shortener", icon: Link2 },
  { href: "/random-number-generator", label: "Random Number Gen", icon: Gamepad2 },
  { href: "/drawing-pad", label: "Drawing Pad", icon: Paintbrush },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="p-4">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="ToolSuite Home"
        >
          <FolderKanban className="h-7 w-7 text-primary" />
          <div className="group-data-[collapsible=icon]:hidden">
            <h2 className="text-lg font-bold tracking-tighter text-foreground">
              ToolSuite
            </h2>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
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
