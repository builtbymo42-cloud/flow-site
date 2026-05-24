import React from 'react';
import { motion } from 'motion/react';
import { FadeInUp } from '../utils/animations';

export function Enterprise() {
  return (
    <section id="enterprise" className="py-32 relative text-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full flex flex-col items-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={FadeInUp}
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-gray-500 mb-8 block">
            Trusted by the architects of tomorrow
          </span>
          
          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-20 opacity-50">
            {/* Fictional corporate logos represented by typography/shapes */}
            <div className="text-xl md:text-2xl font-display font-bold tracking-tighter">OBLIVION</div>
            <div className="text-xl md:text-2xl font-mono font-light tracking-widest italic">NEXUS</div>
            <div className="text-xl md:text-2xl font-sans font-black tracking-tight">SYMMETRY</div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border-2 border-white rounded-full"></div>
              <span className="text-xl md:text-2xl font-display font-medium tracking-wide">AETHER</span>
            </div>
            <div className="text-xl md:text-2xl font-display text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
              S Y N T H E T I C S
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
