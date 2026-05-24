import React from 'react';
import { motion } from 'motion/react';

export function FinalCta() {
  return (
    <section className="py-40 relative flex items-center justify-center overflow-hidden text-center text-white min-h-[80vh]">
      {/* Immersive Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-r from-flow-cyan/20 to-flow-magenta/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[#020202]/50 backdrop-blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl px-4 flex flex-col items-center">
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="font-mono text-flow-cyan text-xs sm:text-sm tracking-[0.3em] uppercase mb-8"
        >
          The network is live
        </motion.p>
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl md:text-7xl font-display font-light leading-tight mb-12 text-gray-100"
        >
          Secure the future of <br className="hidden md:block"/>
          <span className="text-gradient">digital infrastructure.</span>
        </motion.h2>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="relative group cursor-pointer inline-block"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-flow-cyan to-flow-magenta rounded-full blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
          <a 
            href="#hero" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block relative px-12 py-5 bg-black text-white font-mono uppercase tracking-[0.2em] text-sm rounded-full border border-white/10 hover:border-white/30 transition-colors overflow-hidden"
          >
             <span className="relative z-10">Enter FLOW</span>
             
             {/* Sparkle lines */}
             <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
             <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>
      </div>
      
      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-flow-magenta/50 to-transparent" />
    </section>
  );
}
