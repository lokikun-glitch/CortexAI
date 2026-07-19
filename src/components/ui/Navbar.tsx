'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Zap, Download, Trash2, Plus, Command } from 'lucide-react';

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
      className="relative z-50 flex-shrink-0 px-4 pt-3"
    >
      {/* Floating glass pill navbar */}
      <header
        className="max-w-3xl mx-auto glass-md rounded-2xl px-4 py-2.5 flex items-center justify-between"
        style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.06) inset' }}
      >
        {/* Left: Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="relative flex items-center justify-center h-8 w-8 rounded-xl"
            style={{ background: 'linear-gradient(135deg, #7c5cff, #a855f7)', boxShadow: '0 0 16px rgba(124,92,255,0.5)' }}
          >
            <BrainCircuit size={16} className="text-white" />
            {/* Breathing glow ring */}
            <div className="absolute inset-0 rounded-xl anim-breathe" style={{
              background: 'transparent',
              boxShadow: '0 0 0 4px rgba(124,92,255,0.25)',
            }} />
          </div>
          <div>
            <span className="text-sm font-semibold text-gradient-sm tracking-tight">CortexAI</span>
            <div className="text-[9px] text-[var(--text-3)] font-medium tracking-widest leading-none mt-px">CONTEXT-AWARE</div>
          </div>
        </div>

        {/* Center: Session pill */}
        <div className="hidden sm:flex items-center gap-2 glass rounded-full px-3 py-1.5 cursor-default">
          <Zap size={11} className="text-[var(--primary)]" />
          <span className="text-[11px] font-medium text-[var(--text-2)]">
            {messageCount > 1 ? `${messageCount} messages` : 'New session'}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--success)] anim-ping flex-shrink-0" />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          {/* Cmd+K shortcut */}
          <motion.button
            onClick={onCommandPalette}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            title="Command Palette (⌘K)"
            aria-label="Open command palette"
            className="hidden md:flex items-center gap-1.5 glass rounded-lg px-2.5 py-1.5 text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors"
          >
            <Command size={11} />
            <span className="text-[10px] font-medium">K</span>
          </motion.button>

          <motion.button onClick={onExport} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            title="Export" aria-label="Export conversation"
            className="glass p-2 rounded-xl text-[var(--text-3)] hover:text-[var(--text-1)] hover:bg-white/5 transition-all">
            <Download size={14} />
          </motion.button>

          <motion.button onClick={onClearChat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            title="New session" aria-label="Clear and start new session"
            className="flex items-center gap-1.5 glass rounded-xl px-2.5 py-1.5 text-[var(--text-3)] hover:text-[var(--error)] hover:bg-red-500/8 transition-all">
            <Trash2 size={13} />
            <span className="text-[11px] font-medium hidden sm:block">Clear</span>
          </motion.button>
        </div>
      </header>
    </motion.div>
  );
};
