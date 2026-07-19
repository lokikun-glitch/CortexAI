'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';

const STAGES = ['Understanding context', 'Reasoning', 'Generating response'];

export const TypingIndicator: React.FC = () => {
  const [stage, setStage] = React.useState(0);

  React.useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 800);
    const t2 = setTimeout(() => setStage(2), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8, scale: 0.96 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-start gap-2.5 mb-5"
      >
        {/* Avatar */}
        <div className="h-7 w-7 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ background: 'linear-gradient(135deg, #6d28d9, #7c5cff)', boxShadow: '0 2px 12px rgba(109,40,217,0.35)' }}>
          <BrainCircuit size={13} className="text-white" />
        </div>

        {/* Glass bubble */}
        <div className="rounded-2xl rounded-tl-md overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.045)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.09)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.28)',
          }}>
          <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(124,92,255,0.35), rgba(79,209,255,0.25), transparent)' }} />
          <div className="px-4 py-3 flex items-center gap-4">
            {/* Dots */}
            <div className="flex items-center gap-1.5">
              {[0,1,2].map(i => (
                <div key={i} className="typing-dot" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
            {/* Stage label */}
            <AnimatePresence mode="wait">
              <motion.span
                key={stage}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="text-[11px] font-medium"
                style={{ color: 'var(--text-3)' }}
              >
                {STAGES[stage]}…
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
