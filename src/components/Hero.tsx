import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="hero" className="relative w-full h-[100svh] overflow-hidden flex items-center justify-center">
      {/* Spline Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
          {/* @ts-ignore - Web component */}
          <spline-viewer
            url="https://prod.spline.design/pm9LMT7lnU1uhQIW/scene.splinecode"
            style={{
              position: 'absolute',
              top: '-20px',
              left: 0,
              width: '100%',
              height: '120%',
              border: 'none',
              transform: 'scale(1.12) translateY(40px)',
            }}
          />
          {/* Vignette/Fade to blend Spline into the black background */}
          <div 
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at center, transparent 20%, rgba(2,2,2,0.85) 80%, #020202 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* Bottom gradient fade to seamlessly blend into next section */}
          <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#020202] to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-mono text-flow-cyan text-xs sm:text-sm tracking-[0.3em] uppercase mb-6"
        >
          Keep your data
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[5rem] sm:text-[8rem] md:text-[10rem] lg:text-[12rem] font-display font-light leading-none tracking-widest text-gradient glow-shimmer z-10"
          style={{ textShadow: '0 0 40px rgba(0, 240, 255, 0.3)' }}
        >
          FLOW
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-gray-400 font-sans font-light text-lg sm:text-xl md:text-2xl max-w-2xl mt-6 mb-12"
        >
          The nervous system for planetary-scale computation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="relative group cursor-pointer"
        >
          <div className="absolute inset-0 bg-flow-cyan/20 blur-xl rounded-full group-hover:bg-flow-cyan/40 group-hover:blur-2xl transition-all duration-500" />
          <a 
            href="#infrastructure" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('infrastructure')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="relative flex items-center gap-3 px-8 py-4 glass-panel rounded-full text-white font-mono uppercase tracking-widest text-sm hover:bg-white/10 transition-colors border border-flow-cyan/30 overflow-hidden"
          >
            <span className="relative z-10">Engage</span>
            <ChevronRight size={16} className="text-flow-cyan relative z-10 group-hover:translate-x-1 transition-transform" />
            
            {/* Shimmer effect inside button */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000" />
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */ }
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-flow-cyan">Descend</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-flow-cyan to-transparent"
          animate={{
            scaleY: [0, 1, 0],
            translateY: [0, 10, 20],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ originY: 0 }}
        />
      </motion.div>
    </section>
  );
}
