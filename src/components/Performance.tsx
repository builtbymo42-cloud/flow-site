import React from 'react';
import { motion } from 'motion/react';
import { FadeInUp, StaggerContainer } from '../utils/animations';

export function Performance() {
  return (
    <section id="performance" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 text-center md:text-left">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={FadeInUp}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-light mb-4">
            <span className="text-gray-500">Unbounded</span> <br />
            <span className="text-white">Performance</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg font-light">
            Throughput designed for AGI. Millisecond latency doesn't cut it anymore; we operate in microseconds.
          </p>
        </motion.div>

        <motion.div
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, margin: "-50px" }}
           variants={StaggerContainer}
           className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl"
        >
          {[
            { value: "0.2ms", label: "P99 LATENCY", color: "text-flow-cyan" },
            { value: "40Tbps", label: "BACKBONE", color: "text-white" },
            { value: "100%", label: "UPTIME SLA", color: "text-flow-magenta" },
            { value: "<5µs", label: "JITTER", color: "text-flow-violet" },
          ].map((stat, i) => (
             <motion.div key={i} variants={FadeInUp} className="flex flex-col gap-2">
                <span className={`text-3xl md:text-5xl font-display font-light tracking-tighter ${stat.color} drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]`}>
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] md:text-xs text-gray-500 tracking-widest uppercase">
                  {stat.label}
                </span>
             </motion.div>
          ))}
        </motion.div>

        {/* Abstract Graph Visualization */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={FadeInUp}
          className="mt-20 w-full h-48 md:h-64 relative rounded-xl overflow-hidden glass-panel border-white/5 flex items-end px-4 pt-8"
        >
          {/* Animated vertical bars */}
          <div className="absolute inset-0 flex items-end justify-between px-4 pb-0 z-0">
            {[...Array(40)].map((_, i) => (
              <motion.div 
                key={i}
                className="w-1 md:w-3 bg-gradient-to-t from-flow-cyan/40 to-flow-magenta/40 rounded-t-sm"
                initial={{ height: '0%' }}
                whileInView={{ height: `${20 + Math.random() * 80}%` }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 1.5, 
                  ease: "easeOut",
                  delay: i * 0.05 
                }}
              />
            ))}
          </div>
          
          <div className="absolute top-6 left-6 font-mono text-xs text-flow-cyan tracking-widest uppercase">
            Global Request Throughput
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] to-transparent z-10 pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
