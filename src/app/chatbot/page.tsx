
'use client';

import dynamic from 'next/dynamic';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const ChatInterface = dynamic(() => import('./chat-interface'), {
  ssr: false,
  loading: () => (
    <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
      <div className="flex-1 pr-4 space-y-4">
        <div className="flex items-start gap-3">
          <Skeleton className="w-8 h-8 rounded-full border" />
          <Skeleton className="w-48 h-12 rounded-lg" />
        </div>
        <div className="flex items-start gap-3 justify-end">
          <Skeleton className="w-32 h-12 rounded-lg" />
          <Skeleton className="w-8 h-8 rounded-full border" />
        </div>
      </div>
      <div className="flex items-center gap-2 pt-4 border-t">
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 w-10" />
      </div>
    </CardContent>
  ),
});

export default function ChatbotPage() {
  return (
    <Card className="h-[calc(100vh-4rem)] max-w-3xl mx-auto flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot /> AI Chatbot
        </CardTitle>
        <CardDescription>
          Have a conversation with our friendly AI assistant.
        </CardDescription>
      </CardHeader>
      <ChatInterface />
    </Card>
  );
}
