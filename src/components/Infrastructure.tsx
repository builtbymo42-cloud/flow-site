import React from 'react';
import { motion } from 'motion/react';
import { FadeInUp, StaggerContainer } from '../utils/animations';
import { Server, Zap, Globe, Cpu } from 'lucide-react';

const coreFeatures = [
  { icon: Server, title: "Quantum Node Clusters", desc: "Decentralized compute instances with zero-latency synchronization globally." },
  { icon: Zap, title: "Neural Fabric Edge", desc: "Data processing at the absolute edge, powered by optical interconnects." },
  { icon: Globe, title: "Planetary Sync", desc: "Cross-region active-active replication ensuring atomic consistency." },
  { icon: Cpu, title: "Dynamic Silicon", desc: "Hardware acceleration allocating tensor cores autonomously based on load." }
];

export function Infrastructure() {
  return (
    <section id="infrastructure" className="py-32 relative">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdib3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBvcGFjaXR5PSIwLjA1CIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjEiPjxwYXRoIGQ9Ik0wIDYwaDYwTTAgMzBoNjBNMCAwaDYwTTAgMHY2ME0zMCAwdjYwTTYwIDB2NjAiLz48L2c+PC9zdmc+')] opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={FadeInUp}
          className="mb-20 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-6xl font-display font-light mb-4">
            <span className="text-gray-500">Global</span> <br />
            <span className="text-white">Infrastructure</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg font-light">
            We've redesigned cloud architecture from the silicon up. A fabric of interconnected intelligence that scales effortlessly and responds instantly.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={StaggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {coreFeatures.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={FadeInUp}
              className="glass-panel p-8 rounded-2xl relative group overflow-hidden border border-white/5 hover:border-flow-cyan/30 transition-colors duration-500 cursor-default"
            >
              {/* Inner ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-flow-cyan/5 to-flow-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Animated top line */}
              <div className="absolute top-0 left-0 h-[1px] w-0 bg-gradient-to-r from-flow-cyan to-flow-magenta group-hover:w-full transition-all duration-700 ease-out" />
              
              <div className="relative z-10 flex flex-col items-start">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 mb-6 text-flow-cyan group-hover:text-white transition-colors duration-300 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                  <feature.icon strokeWidth={1} size={28} />
                </div>
                <h3 className="text-xl font-display tracking-widest text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-light font-sans text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
