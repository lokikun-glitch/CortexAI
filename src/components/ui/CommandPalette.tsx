'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Zap, Trash2, Download, X, ArrowRight, BrainCircuit, Code, BookOpen, Globe, Sparkles } from 'lucide-react';

interface CommandItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  description: string;
  action: () => void;
  category: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onClearChat: () => void;
  onExport: () => void;
  onSuggest: (text: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onClearChat, onExport, onSuggest }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const COMMANDS: CommandItem[] = [
    { id: 'new', icon: <Trash2 size={14} />, label: 'New Session', description: 'Clear and start fresh', action: () => { onClearChat(); onClose(); }, category: 'Session' },
    { id: 'export', icon: <Download size={14} />, label: 'Export Conversation', description: 'Save as text file', action: () => { onExport(); onClose(); }, category: 'Session' },
    { id: 'brainstorm', icon: <Sparkles size={14} />, label: 'Brainstorm Ideas', description: 'Help me brainstorm a new SaaS product', action: () => { onSuggest('Help me brainstorm ideas for a new SaaS product.'); onClose(); }, category: 'Prompts' },
    { id: 'code', icon: <Code size={14} />, label: 'Write Code', description: 'Write a TypeScript debounce function', action: () => { onSuggest('Write a TypeScript function that debounces API calls.'); onClose(); }, category: 'Prompts' },
    { id: 'summarize', icon: <BookOpen size={14} />, label: 'Summarize Text', description: 'Summarize Atomic Habits', action: () => { onSuggest('Summarize the key ideas of the book "Atomic Habits".'); onClose(); }, category: 'Prompts' },
    { id: 'translate', icon: <Globe size={14} />, label: 'Translate Text', description: 'Translate a phrase to French', action: () => { onSuggest('Translate "The future belongs to those who believe" into French.'); onClose(); }, category: 'Prompts' },
  ];

  const filtered = COMMANDS.filter(c =>
    query === '' || c.label.toLowerCase().includes(query.toLowerCase()) || c.description.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) { setQuery(''); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100]"
            style={{ background: 'rgba(8,11,20,0.75)', backdropFilter: 'blur(6px)' }}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-[20%] z-[101] mx-auto w-full max-w-lg"
          >
            <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(15,18,30,0.95)', backdropFilter: 'blur(40px)', border: '1px solid rgba(124,92,255,0.25)', boxShadow: '0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(124,92,255,0.15)' }}>
              {/* Search */}
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
                <Search size={15} className="text-[var(--text-3)] flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search commands…"
                  className="flex-1 bg-transparent outline-none text-sm text-[var(--text-1)] placeholder-[var(--text-3)]"
                  aria-label="Command palette search"
                />
                <button onClick={onClose} className="text-[var(--text-3)] hover:text-[var(--text-1)] transition-colors">
                  <X size={14} />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-72 overflow-y-auto py-2">
                {Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    <p className="px-4 pt-2 pb-1 text-[10px] font-semibold text-[var(--text-3)] uppercase tracking-widest">{category}</p>
                    {items.map(item => (
                      <motion.button
                        key={item.id}
                        onClick={item.action}
                        whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors group"
                      >
                        <span className="text-[var(--primary)] flex-shrink-0">{item.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--text-1)]">{item.label}</p>
                          <p className="text-[11px] text-[var(--text-3)] truncate">{item.description}</p>
                        </div>
                        <ArrowRight size={12} className="text-[var(--text-3)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.button>
                    ))}
                  </div>
                ))}
                {filtered.length === 0 && (
                  <p className="text-center text-sm text-[var(--text-3)] py-8">No commands found</p>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--border)]">
                <span className="text-[10px] text-[var(--text-3)]">↑↓ Navigate · Enter Select · Esc Close</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
