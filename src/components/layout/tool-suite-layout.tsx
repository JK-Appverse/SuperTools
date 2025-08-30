
"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { Menu, LayoutDashboard, Share2 } from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import Navigation from "@/components/navigation";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";

function MobileHeader() {
  const { isMobile } = useSidebar();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !isMobile) {
    return null;
  }

  return (
    <header className="flex h-14 items-center justify-between border-b bg-background px-4 md:hidden">
      <Link href="/" className="flex items-center gap-2 font-bold">
        <LayoutDashboard className="h-6 w-6 text-primary" />
        <span>Super Tools</span>
      </Link>
      <SidebarTrigger>
        <Menu className="h-6 w-6" />
        <span className="sr-only">Toggle Sidebar</span>
      </SidebarTrigger>
    </header>
  );
}

export default function ToolSuiteLayout({ children }: { children: ReactNode }) {
  const [canShare, setCanShare] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (navigator.share) {
      setCanShare(true);
    }
  }, []);

  const handleShare = async () => {
    try {
      await navigator.share({
        title: "Super Tools - 50+ AI & Daily Use Tools",
        text: "Check out this awesome collection of free AI and daily use tools!",
        url: window.location.origin,
      });
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Could not share",
        description: "Something went wrong while trying to share.",
      });
    }
  };


  return (
    <SidebarProvider>
      <Sidebar>
        <Navigation />
      </Sidebar>
      <SidebarInset>
        <MobileHeader/>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
        <footer className="p-4 text-center text-sm text-muted-foreground space-y-2">
           {canShare && (
              <Button variant="outline" onClick={handleShare}>
                <Share2 className="mr-2 h-4 w-4" />
                Share this App
              </Button>
           )}
          <p>Made by JK</p>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}
