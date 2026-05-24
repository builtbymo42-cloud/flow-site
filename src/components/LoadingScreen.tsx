import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(onComplete, 800); // Wait for exit animation
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020202]"
      initial={{ opacity: 1 }}
      animate={{ opacity: loading ? 1 : 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{ pointerEvents: loading ? 'auto' : 'none' }}
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* Glow behind logo */}
        <motion.div
          className="absolute w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, rgba(255, 0, 60, 0.05) 50%, transparent 100%)',
            filter: 'blur(30px)',
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.2, 1], opacity: [0, 1, 0.5] }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        <motion.h1
          className="text-6xl md:text-8xl font-display font-light text-gradient glow-shimmer relative z-10"
          initial={{ letterSpacing: '0.2em', filter: 'blur(10px)', opacity: 0 }}
          animate={{ letterSpacing: '0.5em', filter: 'blur(0px)', opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        >
          FLOW
        </motion.h1>
        
        <motion.div
          className="h-[1px] bg-gradient-to-r from-transparent via-flow-cyan to-transparent mt-8"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 200, opacity: 0.5 }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
        />
        
        <motion.p
          className="text-xs font-mono text-flow-cyan/70 mt-4 tracking-[0.3em] uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 1 }}
        >
          Initializing Core Systems
        </motion.p>
      </div>
    </motion.div>
  );
}
