'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

export const AnimatedBackground: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  // Gentle drifting particles — deterministic so no hydration mismatch
  const particles = useMemo(() =>
    Array.from({ length: 18 }, (_, i) => ({
      left: (i * 53.7) % 100,
      size: 2 + (i % 3),
      duration: 18 + (i % 7) * 3,
      delay: -(i * 1.7),
      dx: ((i % 5) - 2) * 12,
    })), []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true" style={{ zIndex: 0 }}>

      <div className="absolute inset-0" style={{
        background: 'linear-gradient(150deg, #090B16 0%, #0d1117 45%, #100c22 100%)',
      }} />

      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 85% 75% at 50% 45%, transparent 35%, rgba(0,0,0,0.65) 100%)',
      }} />

      <motion.div
        className="absolute rounded-full anim-blob"
        style={{
          width: '65vw', height: '65vw', top: '-20%', left: '-15%',
          background: 'radial-gradient(circle, rgba(124,92,255,0.26) 0%, rgba(99,58,222,0.09) 45%, transparent 70%)',
          filter: 'blur(72px)',
        }}
        animate={{ x: [0, 50, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.07, 0.97, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute rounded-full"
        style={{
          width: '55vw', height: '55vw', bottom: '-20%', right: '-10%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.20) 0%, rgba(124,92,255,0.07) 45%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{ x: [0, -40, 20, 0], y: [0, 25, -15, 0], scale: [1, 1.09, 0.95, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      />

      <motion.div
        className="absolute rounded-full"
        style={{
          width: '38vw', height: '38vw', top: '30%', left: '42%',
          background: 'radial-gradient(circle, rgba(79,209,255,0.14) 0%, transparent 65%)',
          filter: 'blur(90px)',
        }}
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 25, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
      />

      {/* Floating particles for texture / depth */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full anim-drift"
          style={{
            left: `${p.left}%`,
            bottom: '-5%',
            width: p.size, height: p.size,
            background: i % 2 === 0 ? 'rgba(124,92,255,0.5)' : 'rgba(79,209,255,0.4)',
            boxShadow: '0 0 6px currentColor',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ['--dx' as any]: `${p.dx}px`,
          }}
        />
      ))}

      <div
        ref={glowRef}
        className="absolute pointer-events-none"
        style={{
          width: '420px', height: '420px',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(124,92,255,0.08) 0%, transparent 65%)',
          transition: 'left 0.12s ease, top 0.12s ease',
        }}
      />
    </div>
  );
};