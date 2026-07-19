'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, Sparkles } from 'lucide-react';
import clsx from 'clsx';

interface InputAreaProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSendMessage, isLoading, disabled }) => {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const autoResize = useCallback(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, []);

  useEffect(() => { autoResize(); }, [input, autoResize]);
  useEffect(() => { textareaRef.current?.focus(); }, []);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading || disabled) return;
    onSendMessage(trimmed);
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const canSend = input.trim().length > 0 && !isLoading && !disabled;

  return (
    <div className="w-full px-4 pb-3 pt-1">
      <div className="max-w-2xl mx-auto">

        {/* Glow wrapper */}
        <div className="relative">
          <AnimatePresence>
            {isFocused && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute pointer-events-none"
                style={{
                  inset: '-2px', borderRadius: 22,
                  background: 'linear-gradient(135deg, rgba(124,92,255,0.3), rgba(79,209,255,0.2), rgba(168,85,247,0.25))',
                  filter: 'blur(12px)',
                }}
              />
            )}
          </AnimatePresence>

          {/* Glass input card */}
          <div
            className="relative rounded-[22px] overflow-hidden transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(32px)',
              border: isFocused
                ? '1px solid rgba(124,92,255,0.5)'
                : '1px solid rgba(255,255,255,0.1)',
              boxShadow: isFocused
                ? '0 0 0 1px rgba(124,92,255,0.25), 0 12px 40px rgba(0,0,0,0.5)'
                : '0 8px 32px rgba(0,0,0,0.4)',
            }}
          >
            {/* Animated top border on focus */}
            <AnimatePresence>
              {isFocused && (
                <motion.div
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} exit={{ scaleX: 0 }}
                  className="absolute top-0 left-0 right-0"
                  style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(124,92,255,0.8), rgba(79,209,255,0.6), transparent)',
                    transformOrigin: 'left',
                  }}
                />
              )}
            </AnimatePresence>

            {/* Textarea + Send row */}
            <div className="flex items-end gap-2 px-4 pt-3.5 pb-2.5">
              {/* Sparkle decoration */}
              <div className="flex-shrink-0 mb-1.5 opacity-40">
                <Sparkles size={14} style={{ color: 'var(--primary)' }} />
              </div>

              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Ask CortexAI anything…"
                disabled={isLoading || disabled}
                aria-label="Message input"
                className={clsx(
                  'flex-1 bg-transparent resize-none outline-none text-sm leading-relaxed',
                  'placeholder-[var(--text-3)] text-[var(--text-1)]',
                  'min-h-[36px] max-h-[150px] overflow-y-auto py-1.5',
                  (isLoading || disabled) && 'opacity-50 cursor-not-allowed'
                )}
                style={{ width: 0 }}
              />

              {/* Send button */}
              <motion.button
                onClick={handleSend}
                disabled={!canSend}
                aria-label="Send message"
                whileHover={canSend ? { scale: 1.08 } : {}}
                whileTap={canSend ? { scale: 0.92 } : {}}
                className="flex-shrink-0 mb-0.5 h-9 w-9 rounded-xl flex items-center justify-center transition-all duration-300"
                style={canSend ? {
                  background: 'linear-gradient(135deg, #7c5cff, #a855f7)',
                  boxShadow: '0 4px 16px rgba(124,92,255,0.45)',
                  color: 'white',
                } : {
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--text-3)',
                  cursor: 'not-allowed',
                }}
              >
                <AnimatePresence mode="wait">
                  {isLoading
                    ? <motion.div key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <Loader2 size={15} className="animate-spin" />
                      </motion.div>
                    : <motion.div key="s" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                        <Send size={14} className="ml-0.5" />
                      </motion.div>
                  }
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Bottom bar */}
            <div className="flex items-center justify-between px-4 py-2 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <span className="text-[10px] select-none" style={{ color: 'var(--text-3)' }}>
                {input.length > 0 ? `${input.length} / 1000 chars` : 'Enter to send · Shift+Enter for new line · ⌘K for commands'}
              </span>
              <AnimatePresence>
                {isLoading && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: 'var(--primary)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] animate-pulse" />
                    CortexAI is thinking
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <p className="text-center text-[10px] mt-2.5 select-none" style={{ color: 'var(--text-3)' }}>
          CortexAI may make mistakes. Always verify important information.
        </p>
      </div>
    </div>
  );
};
