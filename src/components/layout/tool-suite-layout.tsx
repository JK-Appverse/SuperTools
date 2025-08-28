"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { Menu, FolderKanban } from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import Navigation from "@/components/navigation";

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
        <FolderKanban className="h-6 w-6 text-primary" />
        <span>ToolSuite</span>
      </Link>
      <SidebarTrigger>
        <Menu className="h-6 w-6" />
        <span className="sr-only">Toggle Sidebar</span>
      </SidebarTrigger>
    </header>
  );
}

export default function ToolSuiteLayout({ children }: { children: ReactNode }) {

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
        <footer className="p-4 text-center text-sm text-muted-foreground">
          Made by Jatin
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}
