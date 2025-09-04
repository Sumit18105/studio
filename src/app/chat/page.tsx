'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { aiChatbotSupport } from '@/ai/flows/ai-chatbot-support';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Send, AlertTriangle, User, Bot } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';

type Message = {
  text: string;
  isUser: boolean;
  showHelpButton?: boolean;
};

const CuteBotAvatar = () => (
  <Avatar className="w-10 h-10 border-2 border-primary/50 shadow-lg">
    <AvatarFallback className="bg-primary/20 relative overflow-visible">
       <div className="absolute top-1 w-8 h-8 bg-blue-300 rounded-full animate-pulse" />
      <Bot className="w-6 h-6 text-blue-800 z-10" />
    </AvatarFallback>
  </Avatar>
);

export default function ChatPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    { text: "Hello! I'm your confidential wellness assistant. How are you feeling today?", isUser: false },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: Message = { text: input, isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const response = await aiChatbotSupport({ message: currentInput });
      const aiMessage: Message = {
        text: response.response,
        isUser: false,
        showHelpButton: response.distressDetected,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error with AI chatbot:', error);
      const errorMessage: Message = {
        text: "I'm having trouble connecting right now. Please try again later.",
        isUser: false,
      };
      setMessages((prev) => [...prev, errorMessage]);
      toast({
        title: "Error",
        description: "Could not get a response from the chatbot.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="fixed inset-0 -z-10">
        <Image
          src="https://picsum.photos/1920/1080"
          alt="A calming nature background"
          data-ai-hint="calm nature"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/50 backdrop-blur-sm" />
      </div>
      <div className="flex justify-center">
        <Card className="w-full max-w-3xl h-[75vh] flex flex-col relative overflow-hidden bg-background/80 backdrop-blur-sm">
          <CardHeader className="relative z-10 border-b bg-background/70 backdrop-blur-sm">
            <CardTitle className="text-2xl font-bold text-center">AI Wellness Chat</CardTitle>
          </CardHeader>
          <CardContent className="relative z-10 flex-grow overflow-hidden">
            <ScrollArea className="h-full pr-4">
              <div className="space-y-6 pt-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex items-start gap-3',
                      message.isUser ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {!message.isUser && <CuteBotAvatar />}
                    <div className="space-y-2">
                      <div
                        className={cn(
                          'max-w-sm md:max-w-md lg:max-w-lg p-3 rounded-xl shadow-md',
                          message.isUser
                            ? 'bg-primary text-primary-foreground rounded-br-none'
                            : 'bg-card/80 backdrop-blur-lg text-foreground rounded-bl-none'
                        )}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                      </div>
                      {message.showHelpButton && (
                        <Button
                          variant="destructive"
                          size="sm"
                          className="w-full"
                          onClick={() => router.push('/book-appointment')}
                        >
                          <AlertTriangle className="mr-2 h-4 w-4" />
                          Get Professional Help
                        </Button>
                      )}
                    </div>
                    {message.isUser && (
                       <Avatar className="w-8 h-8 shadow-md">
                        <AvatarFallback><User className="w-5 h-5" /></AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-start gap-3 justify-start">
                    <CuteBotAvatar />
                    <div className="max-w-sm md:max-w-md lg:max-w-lg p-3 rounded-xl bg-card/80 backdrop-blur-lg rounded-bl-none">
                      <div className="flex items-center space-x-2">
                        <span className="h-2 w-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-foreground rounded-full animate-pulse"></span>
                      </div>
                    </div>
                  </div>
                )}
                 <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="relative z-10 border-t bg-background/70 backdrop-blur-sm">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex w-full items-center gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <Button type="submit" size="icon" disabled={isLoading || input.trim() === ''}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
}
