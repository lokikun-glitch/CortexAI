'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { BrainCircuit, User, Copy, Check, AlertCircle, CheckCircle2, Zap, ThumbsUp, ThumbsDown } from 'lucide-react';
import clsx from 'clsx';
import type { Intent, ActionType } from '@/lib/types';

interface MessageBubbleProps {
  role: 'user' | 'assistant' | 'system';
  content: string;
  intent?: Intent;
  action?: ActionType;
}

// ─── Code block ─────────────────────────────────────────────────
const CodeBlock: React.FC<{ language: string; children: string }> = ({ language, children }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => { await navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="my-3 rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/8" style={{ background: 'rgba(0,0,0,0.3)' }}>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="ml-2 text-[10px] font-medium text-[var(--text-3)] uppercase tracking-wider">{language || 'code'}</span>
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleCopy} aria-label="Copy code"
          className="flex items-center gap-1.5 text-[11px] transition-colors"
          style={{ color: copied ? 'var(--success)' : 'var(--text-3)' }}>
          {copied ? <><Check size={11} /><span>Copied!</span></> : <><Copy size={11} /><span>Copy</span></>}
        </motion.button>
      </div>
      <SyntaxHighlighter language={language} style={oneDark} showLineNumbers
        customStyle={{ margin: 0, borderRadius: 0, background: 'rgba(0,0,0,0.5)', fontSize: '12.5px', lineHeight: '1.65', fontFamily: 'var(--font-mono)' }}>
        {children}
      </SyntaxHighlighter>
    </div>
  );
};

// ─── Intent chip ─────────────────────────────────────────────────
const IntentChip: React.FC<{ intent: Intent; action?: ActionType }> = ({ intent, action }) => {
  const colors: Record<string, string> = { CALL_AI: '#7c5cff', ANSWER_DIRECTLY: '#10b981', ASK_CLARIFICATION: '#f59e0b', REJECT: '#ef4444', USE_CACHE: '#4fd1ff' };
  const color = action ? (colors[action] ?? '#7c5cff') : '#7c5cff';
  return (
    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
      className="flex items-center gap-1.5 flex-wrap">
      <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
        style={{ background: `${color}14`, border: `1px solid ${color}28`, color }}>
        <CheckCircle2 size={9} /> {intent}
      </span>
      {action && (
        <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
          style={{ background: `${color}10`, border: `1px solid ${color}22`, color: 'var(--text-3)' }}>
          <Zap size={9} style={{ color }} /> {action}
        </span>
      )}
    </motion.div>
  );
};

// ─── Main bubble ─────────────────────────────────────────────────
export const MessageBubble: React.FC<MessageBubbleProps> = ({ role, content, intent, action }) => {
  const isUser  = role === 'user';
  const isError = action === 'REJECT' && !isUser;
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState<boolean | null>(null);

  const handleCopy = async () => { await navigator.clipboard.writeText(content); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={clsx('flex w-full mb-5', isUser ? 'justify-end' : 'justify-start')}
    >
      <div className={clsx('flex gap-2.5 max-w-[82%]', isUser ? 'flex-row-reverse' : 'flex-row')}>

        {/* Avatar */}
        <div className="flex-shrink-0 self-start mt-0.5">
          <div className="h-7 w-7 rounded-xl flex items-center justify-center"
            style={{
              background: isUser ? 'linear-gradient(135deg, #7c5cff, #a855f7)' : isError ? 'linear-gradient(135deg, #ef4444, #f97316)' : 'linear-gradient(135deg, #6d28d9, #7c5cff)',
              boxShadow: isUser ? '0 2px 12px rgba(124,92,255,0.4)' : isError ? '0 2px 8px rgba(239,68,68,0.35)' : '0 2px 12px rgba(109,40,217,0.35)',
            }}
            aria-hidden="true"
          >
            {isUser ? <User size={13} className="text-white" /> : isError ? <AlertCircle size={13} className="text-white" /> : <BrainCircuit size={13} className="text-white" />}
          </div>
        </div>

        {/* Content column */}
        <div className="flex flex-col min-w-0">
          {/* Bubble */}
          {isUser ? (
            <div className="px-4 py-2.5 rounded-2xl rounded-tr-md text-sm leading-relaxed text-white"
              style={{
                background: 'linear-gradient(135deg, rgba(124,92,255,0.75) 0%, rgba(168,85,247,0.7) 100%)',
                border: '1px solid rgba(168,85,247,0.35)',
                backdropFilter: 'blur(16px)',
              }}>
              <p className="whitespace-pre-wrap">{content}</p>
            </div>
          ) : (
            <motion.div
              className="rounded-2xl rounded-tl-md overflow-hidden"
              style={{
                background: isError ? 'rgba(239,68,68,0.07)' : 'rgba(255,255,255,0.045)',
                backdropFilter: 'blur(24px)',
                border: `1px solid ${isError ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.09)'}`,
                boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
              }}
              whileHover={{ boxShadow: '0 6px 32px rgba(124,92,255,0.1)' }}
            >
              {/* Top shimmer line */}
              {!isError && (
                <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(124,92,255,0.35), rgba(79,209,255,0.25), transparent)' }} />
              )}
              <div className="px-4 py-3 prose text-sm">
                <ReactMarkdown
                  components={{
                    code({ className, children }) {
                      const match = /language-(\w+)/.exec(className || '');
                      const str = String(children).replace(/\n$/, '');
                      return match
                        ? <CodeBlock language={match[1]}>{str}</CodeBlock>
                        : <code className={className}>{children}</code>;
                    },
                  }}
                >
                  {content}
                </ReactMarkdown>
              </div>
            </motion.div>
          )}

          {/* Footer row for assistant */}
          {!isUser && (
            <div className="flex items-center gap-2 mt-1.5 ml-0.5 flex-wrap">
              {/* Copy */}
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleCopy}
                aria-label="Copy response"
                className="flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] transition-colors"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: copied ? 'var(--success)' : 'var(--text-3)' }}>
                {copied ? <Check size={9} /> : <Copy size={9} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </motion.button>

              {/* Like */}
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setLiked(liked === true ? null : true)}
                aria-label="Like response" aria-pressed={liked === true}
                className="p-1.5 rounded-lg transition-colors"
                style={{ background: liked === true ? 'rgba(16,185,129,0.12)' : 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: liked === true ? 'var(--success)' : 'var(--text-3)' }}>
                <ThumbsUp size={10} />
              </motion.button>

              {/* Dislike */}
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => setLiked(liked === false ? null : false)}
                aria-label="Dislike response" aria-pressed={liked === false}
                className="p-1.5 rounded-lg transition-colors"
                style={{ background: liked === false ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: liked === false ? 'var(--error)' : 'var(--text-3)' }}>
                <ThumbsDown size={10} />
              </motion.button>

              {/* Intent chip */}
              {intent && <IntentChip intent={intent} action={action} />}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
