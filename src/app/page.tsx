'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageBubble } from '@/components/chat/MessageBubble';
import { InputArea } from '@/components/chat/InputArea';
import { TypingIndicator } from '@/components/chat/TypingIndicator';
import { EmptyState } from '@/components/chat/EmptyState';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Navbar } from '@/components/ui/Navbar';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { toast } from 'react-hot-toast';
import type { Intent, ActionType } from '@/lib/types';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  intent?: Intent;
  action?: ActionType;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'initial',
  role: 'assistant',
  content: 'Welcome to CortexAI! I am your context-aware AI assistant. How can I help you today?',
};

export default function Home() {
  const [messages, setMessages]     = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [isLoading, setIsLoading]   = useState(false);
  const [cmdOpen, setCmdOpen]       = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isEmptySession = messages.length === 1 && messages[0].id === 'initial';

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, isLoading, scrollToBottom]);

  // Global Ctrl+K / ⌘K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), role: 'user', content };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: content }),
      });
      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response || 'No response generated.',
        intent: data.intent,
        action: data.action,
      }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your request. Please try again.',
        action: 'REJECT',
      }]);
      toast.error('Failed to get a response.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => { setMessages([INITIAL_MESSAGE]); toast.success('Session cleared'); };

  const handleExport = () => {
    const text = messages.map(m => `[${m.role.toUpperCase()}]\n${m.content}`).join('\n\n---\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = `cortexai-${new Date().toISOString().slice(0,10)}.txt`;
    a.click(); URL.revokeObjectURL(url);
    toast.success('Conversation exported!');
  };

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden" role="application" aria-label="CortexAI Chat">

      {/* Layer 0: Animated background */}
      <AnimatedBackground />

      {/* Command Palette overlay */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onClearChat={handleClearChat}
        onExport={handleExport}
        onSuggest={handleSendMessage}
      />

      {/* Layer 1: Floating navbar */}
      <Navbar
        onClearChat={handleClearChat}
        onExport={handleExport}
        messageCount={messages.length}
        onCommandPalette={() => setCmdOpen(true)}
      />

      {/* Layer 2: Chat scroll area */}
      <main
        className="relative flex-1 overflow-y-auto"
        style={{ zIndex: 10 }}
        aria-live="polite"
        aria-relevant="additions"
      >
        <div className="max-w-2xl mx-auto px-4 py-6 min-h-full flex flex-col">

          {/* Empty / Hero state */}
          <AnimatePresence>
            {isEmptySession && (
              <motion.div
                key="empty"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex-1 flex items-center justify-center"
              >
                <EmptyState onSuggest={handleSendMessage} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Messages */}
          {!isEmptySession && (
            <div className="flex flex-col pt-2">
              {messages.map(msg => (
                <MessageBubble
                  key={msg.id}
                  role={msg.role}
                  content={msg.content}
                  intent={msg.intent}
                  action={msg.action}
                />
              ))}
              <AnimatePresence>
                {isLoading && <TypingIndicator key="typing" />}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      {/* Layer 3: Input bar */}
      <div className="relative flex-shrink-0" style={{ zIndex: 20 }}>
        {/* Fade mask above input */}
        <div className="absolute bottom-full left-0 right-0 h-12 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(8,11,20,0.95), transparent)' }} />
        <div style={{ background: 'rgba(8,11,20,0.8)', backdropFilter: 'blur(20px)' }}>
          <InputArea onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </div>

    </div>
  );
}
