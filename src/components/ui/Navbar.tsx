'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Download, Trash2, Command } from 'lucide-react';

interface NavbarProps {
  onClearChat: () => void;
  onExport: () => void;
  messageCount: number;
  onCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onClearChat, onExport, messageCount, onCommandPalette }) => {
  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-50 flex-shrink-0 px-4 pt-4"
    >
      <header
        className="max-w-3xl mx-auto glass-md rounded-2xl px-5 py-3 flex items-center justify-between"
        style={{ boxShadow: 'var(--shadow-md)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="relative flex items-center justify-center h-9 w-9 rounded-xl"
            style={{ background: 'linear-gradient(135deg, #7c5cff, #a855f7)', boxShadow: '0 0 18px rgba(124,92,255,0.55)' }}
          >
            <BrainCircuit size={17} className="text-white" />
            <div className="absolute inset-0 rounded-xl anim-breathe" style={{
              background: 'transparent',
              boxShadow: '0 0 0 4px rgba(124,92,255,0.28)',
            }} />
          </div>
          <div>
            <span className="text-[15px] font-semibold text-gradient-sm tracking-tight">CortexAI</span>
            <div className="text-[9px] text-[var(--text-3)] font-medium tracking-widest leading-none mt-0.5">CONTEXT-AWARE</div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 glass rounded-full px-3.5 py-1.5 cursor-default">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--success)] opacity-60 anim-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--success)]" />
          </span>
          <span className="text-[11px] font-medium text-[var(--text-2)]">
            {messageCount > 1 ? `${messageCount} messages` : 'New session'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <motion.button
            onClick={onCommandPalette}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.08)' }} whileTap={{ scale: 0.95 }}
            title="Command Palette (⌘K)"
            aria-label="Open command palette"
            className="hidden md:flex items-center gap-1.5 glass rounded-lg px-3 py-2 text-[var(--text-3)] hover:text-[var(--text-1)] transition-colors"
          >
            <Command size={12} />
            <span className="text-[10px] font-medium">K</span>
          </motion.button>

          <motion.button onClick={onExport} whileHover={{ scale: 1.06, backgroundColor: 'rgba(255,255,255,0.08)' }} whileTap={{ scale: 0.94 }}
            title="Export" aria-label="Export conversation"
            className="glass p-2.5 rounded-xl text-[var(--text-3)] hover:text-[var(--text-1)] transition-all">
            <Download size={15} />
          </motion.button>

          <motion.button onClick={onClearChat} whileHover={{ scale: 1.05, backgroundColor: 'rgba(239,68,68,0.1)' }} whileTap={{ scale: 0.95 }}
            title="New session" aria-label="Clear and start new session"
            className="flex items-center gap-1.5 glass rounded-xl px-3 py-2 text-[var(--text-3)] hover:text-[var(--error)] transition-all">
            <Trash2 size={14} />
            <span className="text-[11px] font-medium hidden sm:block">Clear</span>
          </motion.button>
        </div>
      </header>
    </motion.div>
  );
};