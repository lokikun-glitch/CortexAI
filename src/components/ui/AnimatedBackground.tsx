'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export const AnimatedBackground: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  // Mouse-follow cursor glow
  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top  = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true" style={{ zIndex: 0 }}>

      {/* Deep dark base */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(145deg, #080B14 0%, #0d1117 50%, #0f0c1e 100%)',
      }} />

      {/* Vignette */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, rgba(0,0,0,0.7) 100%)',
      }} />

      {/* Blob 1 – Indigo/Purple main */}
      <motion.div
        className="absolute rounded-full anim-blob"
        style={{
          width: '65vw', height: '65vw',
          top: '-20%', left: '-15%',
          background: 'radial-gradient(circle, rgba(124,92,255,0.22) 0%, rgba(99,58,222,0.08) 45%, transparent 70%)',
          filter: 'blur(72px)',
        }}
        animate={{ x: [0, 50, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.07, 0.97, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Blob 2 – Violet bottom-right */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '55vw', height: '55vw',
          bottom: '-20%', right: '-10%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.18) 0%, rgba(124,92,255,0.06) 45%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{ x: [0, -40, 20, 0], y: [0, 25, -15, 0], scale: [1, 1.09, 0.95, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />

      {/* Blob 3 – Cyan accent center */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '35vw', height: '35vw',
          top: '35%', left: '45%',
          background: 'radial-gradient(circle, rgba(79,209,255,0.12) 0%, transparent 65%)',
          filter: 'blur(90px)',
        }}
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 25, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
      />

      {/* Cursor glow */}
      <div
        ref={glowRef}
        className="absolute pointer-events-none"
        style={{
          width: '400px', height: '400px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(124,92,255,0.07) 0%, transparent 65%)',
          transition: 'left 0.12s ease, top 0.12s ease',
        }}
      />
    </div>
  );
};
