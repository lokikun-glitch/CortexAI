'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code, BookOpen, Globe, Sparkles, ArrowRight } from 'lucide-react';

const PROMPTS = [
  { Icon: Sparkles, label: 'Brainstorm', color: '#a855f7', text: 'Help me brainstorm ideas for a new SaaS product.' },
  { Icon: Code,     label: 'Write Code', color: '#7c5cff', text: 'Write a TypeScript function that debounces API calls.' },
  { Icon: BookOpen, label: 'Summarize',  color: '#4fd1ff', text: 'Summarize the key ideas of the book "Atomic Habits".' },
  { Icon: Globe,    label: 'Translate',  color: '#10b981', text: 'Translate "The future belongs to those who believe" into French.' },
];

interface EmptyStateProps {
  onSuggest: (text: string) => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onSuggest }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    className="flex flex-col items-center text-center px-4 py-10 w-full max-w-xl mx-auto"
  >
    {/* Glowing orb hero */}
    <div className="relative mb-10 flex items-center justify-center">
      {/* Outer breathing ring */}
      <div className="absolute rounded-full anim-breathe"
        style={{ width: 120, height: 120, background: 'radial-gradient(circle, rgba(124,92,255,0.25) 0%, transparent 70%)', filter: 'blur(12px)' }} />
      {/* Spinning gradient ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute rounded-full"
        style={{
          width: 80, height: 80,
          background: 'conic-gradient(from 0deg, rgba(124,92,255,0.9), rgba(79,209,255,0.5), rgba(168,85,247,0.7), rgba(124,92,255,0.9))',
          filter: 'blur(2px)',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 3px))',
        }}
      />
      {/* Inner spinning ring (reverse) */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        className="absolute rounded-full"
        style={{
          width: 68, height: 68,
          background: 'conic-gradient(from 90deg, rgba(79,209,255,0.6), transparent, rgba(168,85,247,0.4), transparent)',
          filter: 'blur(1px)',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
        }}
      />
      {/* Core icon */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex items-center justify-center rounded-2xl"
        style={{
          width: 56, height: 56,
          background: 'linear-gradient(135deg, #7c5cff 0%, #a855f7 100%)',
          boxShadow: '0 0 40px rgba(124,92,255,0.7), 0 0 80px rgba(124,92,255,0.3)',
        }}
      >
        <BrainCircuit size={26} className="text-white" />
      </motion.div>
    </div>

    {/* Headline */}
    <motion.h2
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.5 }}
      className="text-[2.6rem] sm:text-[3.2rem] font-bold text-gradient leading-none tracking-tight mb-4"
    >
      Meet CortexAI
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.5 }}
      className="text-[var(--text-2)] text-base sm:text-lg leading-relaxed max-w-sm mb-10"
    >
      Context-aware intelligence that understands before it responds.
    </motion.p>

    {/* Prompt cards */}
    <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
      {PROMPTS.map(({ Icon, label, color, text }, i) => (
        <motion.button
          key={label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 + i * 0.07, duration: 0.4, ease: [0.22,1,0.36,1] }}
          whileHover={{ scale: 1.03, y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onSuggest(text)}
          className="group relative glass rounded-2xl p-4 text-left overflow-hidden cursor-pointer transition-all duration-300"
          style={{
            boxShadow: '0 2px 16px rgba(0,0,0,0.3)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px ${color}40`;
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(0,0,0,0.3)';
          }}
        >
          {/* Hover glow bg */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
            style={{ background: `radial-gradient(circle at 30% 40%, ${color}12 0%, transparent 70%)` }} />

          <div className="relative flex items-start gap-3">
            <div className="flex-shrink-0 p-2 rounded-xl transition-transform duration-300 group-hover:scale-110"
              style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
              <Icon size={15} style={{ color }} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-widest mb-1" style={{ color }}>{label}</p>
              <p className="text-[12.5px] text-[var(--text-2)] leading-snug group-hover:text-[var(--text-1)] transition-colors line-clamp-2">{text}</p>
            </div>
          </div>

          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowRight size={12} style={{ color }} />
          </div>
        </motion.button>
      ))}
    </div>

    {/* Hint */}
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="mt-8 text-[11px] text-[var(--text-3)]"
    >
      Press <kbd className="glass rounded px-1.5 py-0.5 text-[10px] font-mono">⌘K</kbd> to open command palette
    </motion.p>
  </motion.div>
);
