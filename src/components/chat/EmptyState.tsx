'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code, BookOpen, Globe, Sparkles, ArrowRight } from 'lucide-react';

const PROMPTS = [
  { Icon: Sparkles, label: 'Brainstorm', color: '#a855f7', text: 'Help me brainstorm ideas for a new SaaS product.', hint: 'Great for early-stage product thinking' },
  { Icon: Code, label: 'Write Code', color: '#7c5cff', text: 'Write a TypeScript function that debounces API calls.', hint: 'Clean, documented snippets' },
  { Icon: BookOpen, label: 'Summarize', color: '#4fd1ff', text: 'Summarize the key ideas of the book "Atomic Habits".', hint: 'Fast TL;DRs of anything' },
  { Icon: Globe, label: 'Translate', color: '#10b981', text: 'Translate "The future belongs to those who believe" into French.', hint: 'Fluent, natural translations' },
];

interface EmptyStateProps {
  onSuggest: (text: string) => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onSuggest }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="flex flex-col items-center text-center px-4 py-6 w-full max-w-2xl mx-auto"
  >
    <div className="relative mb-6 flex items-center justify-center">
      <div className="absolute rounded-full anim-breathe"
        style={{ width: 140, height: 140, background: 'radial-gradient(circle, rgba(124,92,255,0.3) 0%, transparent 70%)', filter: 'blur(14px)' }} />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute rounded-full"
        style={{
          width: 84, height: 84,
          background: 'conic-gradient(from 0deg, rgba(124,92,255,0.95), rgba(79,209,255,0.55), rgba(168,85,247,0.75), rgba(124,92,255,0.95))',
          filter: 'blur(2px)',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute rounded-full"
        style={{
          width: 70, height: 70,
          background: 'conic-gradient(from 90deg, rgba(79,209,255,0.6), transparent, rgba(168,85,247,0.4), transparent)',
          filter: 'blur(1px)',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
        }}
      />
      <motion.div
        className="anim-float-y relative flex items-center justify-center rounded-2xl"
        style={{
          width: 58, height: 58,
          background: 'linear-gradient(135deg, #7c5cff 0%, #a855f7 100%)',
          boxShadow: '0 0 44px rgba(124,92,255,0.75), 0 0 90px rgba(124,92,255,0.32)',
        }}
      >
        <BrainCircuit size={26} className="text-white" />
      </motion.div>
    </div>

    <motion.h2
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12, duration: 0.5 }}
      className="text-[2.75rem] sm:text-[3.6rem] font-bold text-gradient leading-[1.05] tracking-tight mb-3"
    >
      Meet CortexAI
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="text-[var(--text-2)] text-base sm:text-lg leading-relaxed max-w-md mb-8"
    >
      Context-aware intelligence that understands before it responds.
    </motion.p>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
      {PROMPTS.map(({ Icon, label, color, text, hint }, i) => (
        <motion.button
          key={label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSuggest(text)}
          className="gradient-border-wrap group relative text-left overflow-hidden cursor-pointer"
        >
          <div className="gradient-border-inner glass-md rounded-[29px] p-5 h-full transition-shadow duration-300"
            style={{ boxShadow: 'var(--shadow-sm)' }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[29px]"
              style={{ background: `radial-gradient(circle at 25% 30%, ${color}16 0%, transparent 70%)` }} />

            <div className="relative flex items-start gap-3.5">
              <div className="flex-shrink-0 p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}1c`, border: `1px solid ${color}38` }}>
                <Icon size={17} style={{ color }} />
              </div>
              <div className="min-w-0">
                <p className="text-[12px] font-semibold uppercase tracking-widest mb-1" style={{ color }}>{label}</p>
                <p className="text-[13.5px] text-[var(--text-1)] leading-snug mb-1">{text}</p>
                <p className="text-[11px] text-[var(--text-3)]">{hint}</p>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
              <ArrowRight size={13} style={{ color }} />
            </div>
          </div>
        </motion.button>
      ))}
    </div>

    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.75 }}
      className="mt-7 text-[11px] text-[var(--text-3)]"
    >
      Press <kbd className="glass rounded px-1.5 py-0.5 text-[10px] font-mono">⌘K</kbd> to open command palette
    </motion.p>
  </motion.div>
);