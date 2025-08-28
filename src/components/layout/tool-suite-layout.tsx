"use client";

import { ReactNode, useState, useEffect } from "react";
import Link from "next/link";
import { Menu, FolderKanban } from "lucide-react";

import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Navigation from "@/components/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default function ToolSuiteLayout({ children }: { children: ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <SidebarProvider>
      <Sidebar>
        <Navigation />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background px-4 md:hidden">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <FolderKanban className="h-6 w-6 text-primary" />
            <span>ToolSuite</span>
          </Link>
          {isClient ? (
            <SidebarTrigger>
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Sidebar</span>
            </SidebarTrigger>
          ) : (
            <Skeleton className="h-7 w-7" />
          )}
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
