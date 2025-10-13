// src/app/stress-relief/ai-chat-friend/page.tsx
"use client";

import React, { useState, useEffect, useRef, useActionState } from 'react';
import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import AppLayout from '@/components/layout/AppLayout';
import PageTitle from '@/components/shared/PageTitle';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowLeft, BotMessageSquare, Send, User, Loader2, AlertCircle } from 'lucide-react';
import { handleSendMessageAction } from './actions';
import type { ChatMessage } from '@/lib/types';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="px-6">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Sending...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Send
        </>
      )}
    </Button>
  );
}

const messageVariants = {
  hidden: (isUser: boolean) => ({
    opacity: 0,
    x: isUser ? 50 : -50,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20,
    },
  },
  exit: (isUser: boolean) => ({
    opacity: 0,
    x: isUser ? 50 : -50,
    transition: {
      duration: 0.2,
    },
  }),
};

// New component to correctly use useFormStatus
function ChatForm({
  formAction,
  formRef,
  historyInputRef,
  handleFormSubmit,
  setInputValue,
  inputValue,
  state
}: {
  formAction: any;
  formRef: React.RefObject<HTMLFormElement>;
  historyInputRef: React.RefObject<HTMLInputElement>;
  handleFormSubmit: (formData: FormData) => void;
  setInputValue: (value: string) => void;
  inputValue: string;
  state: any;
}) {
  const { pending } = useFormStatus();

  return (
    <>
      <form
        ref={formRef}
        action={formAction}
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          handleFormSubmit(formData);
        }}
        className="flex w-full items-center space-x-2"
      >
        <input type="hidden" name="history" ref={historyInputRef} />
        <Textarea
          name="message"
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-grow resize-none min-h-[40px] max-h-[120px] py-2"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !pending) {
              e.preventDefault();
              if (inputValue.trim()) {
                 const formData = new FormData(formRef.current!);
                 handleFormSubmit(formData);
              }
            }
          }}
          disabled={pending}
          rows={1}
        />
        <SubmitButton />
      </form>
      {state?.fieldErrors?.message && (
        <Alert variant="destructive" className="mt-2 mx-4 mb-2">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Input Error</AlertTitle>
          <AlertDescription>{state.fieldErrors.message.join(', ')}</AlertDescription>
        </Alert>
      )}
    </>
  );
}


export default function AiChatFriendPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const historyInputRef = useRef<HTMLInputElement>(null);

  const initialState = { aiResponse: undefined, error: undefined, fieldErrors: undefined };
  const [state, formAction] = useActionState(handleSendMessageAction, initialState);

  useEffect(() => {
    // Add initial greeting from AI
    setMessages([
      {
        id: 'initial-ai-greeting',
        sender: 'ai',
        text: "Hello! I'm AI-MIGO, your AI companion. I'm here to listen. Feel free to share whatever is on your mind.",
        timestamp: new Date(),
      }
    ]);
  }, []);


  useEffect(() => {
    if (state?.aiResponse) {
      setMessages(prev => [
        ...prev,
        { id: Date.now().toString() + '-ai', sender: 'ai', text: state.aiResponse!, timestamp: new Date() }
      ]);
    }
    if (state?.error && !state.fieldErrors) {
        setMessages(prev => [
            ...prev,
            { id: Date.now().toString() + '-error', sender: 'ai', text: `Sorry, I encountered an issue: ${state.error}`, timestamp: new Date() }
        ]);
    }

  }, [state]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollableViewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (scrollableViewport) {
        scrollableViewport.scrollTop = scrollableViewport.scrollHeight;
      }
    }
     if (historyInputRef.current) {
      // Keep the history input up to date with the latest messages
      historyInputRef.current.value = JSON.stringify(messages);
    }
  }, [messages]);

  const handleFormSubmit = async (formData: FormData) => {
    const userMessageText = formData.get('message') as string;
    if (!userMessageText.trim()) return;

    setMessages(prev => [
      ...prev,
      { id: Date.now().toString() + '-user', sender: 'user', text: userMessageText, timestamp: new Date() }
    ]);
    setInputValue(''); 

    formAction(formData);
    formRef.current?.reset(); 
  };


  return (
    <AppLayout>
      <div className="mb-6">
        <Button asChild variant="outline" size="sm">
          <Link href="/stress-relief">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Stress Relief
          </Link>
        </Button>
      </div>
      <PageTitle>AI Chat Friend</PageTitle>

      <Card className="w-full max-w-2xl mx-auto shadow-xl flex flex-col h-[70vh]">
        <CardHeader>
          <CardTitle className="flex items-center text-xl">
            <BotMessageSquare className="mr-3 h-7 w-7 text-primary" />
            Chat with AI-MIGO
          </CardTitle>
          <CardDescription>
            Your AI companion is here to listen. Share your thoughts or feelings.
             Remember, I'm an AI and not a substitute for professional help.
          </CardDescription>
        </CardHeader>

        <ScrollArea className="flex-grow p-4" ref={scrollAreaRef}>
          <CardContent className="space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  custom={msg.sender === 'user'}
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                  className={cn(
                    "flex items-end space-x-2 max-w-[85%]",
                    msg.sender === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : ''
                  )}
                >
                  {msg.sender === 'ai' && <BotMessageSquare className="h-8 w-8 text-primary flex-shrink-0 mb-1" />}
                  {msg.sender === 'user' && <User className="h-8 w-8 text-accent flex-shrink-0 mb-1" />}
                  <div
                    className={cn(
                      "p-3 rounded-lg shadow",
                      msg.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                     <p className="text-xs opacity-70 mt-1 text-right">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
             {useFormStatus().pending && messages[messages.length -1]?.sender === 'user' && (
                <motion.div 
                    custom={false}
                    variants={messageVariants}
                    initial="hidden"
                    animate="visible"
                    layout
                    className="flex items-end space-x-2 max-w-[85%]"
                >
                    <BotMessageSquare className="h-8 w-8 text-primary flex-shrink-0 mb-1" />
                    <div className="p-3 rounded-lg shadow bg-secondary text-secondary-foreground">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                </motion.div>
            )}
          </CardContent>
        </ScrollArea>

        <CardFooter className="border-t pt-4 pb-4 flex-col items-start">
           <ChatForm
              formAction={formAction}
              formRef={formRef}
              historyInputRef={historyInputRef}
              handleFormSubmit={handleFormSubmit}
              setInputValue={setInputValue}
              inputValue={inputValue}
              state={state}
            />
        </CardFooter>
      </Card>
    </AppLayout>
  );
}
