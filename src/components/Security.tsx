import React from 'react';
import { motion } from 'motion/react';
import { FadeInUp, StaggerContainer } from '../utils/animations';
import { ShieldAlert, Activity, Lock, ScanLine } from 'lucide-react';

export function Security() {
  return (
    <section id="security" className="py-32 relative overflow-hidden text-center md:text-left">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-flow-magenta/10 to-flow-violet/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={FadeInUp}
          className="mb-20 flex flex-col md:flex-row md:justify-between md:items-end gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-light mb-4">
              <span className="text-gray-500">Autonomous</span> <br />
              <span className="text-white">Security</span>
            </h2>
            <p className="text-gray-400 max-w-xl text-lg font-light">
              Sentient threat detection models evaluating billions of packets in real-time. Immune to polymorphic attacks.
            </p>
          </div>
          
          <div className="glass-panel px-6 py-4 rounded-xl inline-flex items-center gap-4 self-start md:self-auto border-flow-magenta/20 shadow-[0_0_30px_rgba(255,0,60,0.1)]">
            <div className="relative flex items-center justify-center">
              <span className="absolute animate-ping inline-flex h-full w-full rounded-full bg-flow-magenta opacity-30"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-flow-magenta"></span>
            </div>
            <span className="font-mono text-sm tracking-widest uppercase text-flow-magenta">Threat Level: Zero</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative">
          
          {/* Main Visual Panel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={FadeInUp}
            className="lg:col-span-8 glass-panel rounded-2xl p-2 relative overflow-hidden border-white/5 h-[400px]"
          >
            {/* Grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#020202] to-transparent z-10" />
            
            <div className="relative z-20 h-full flex flex-col p-6 pointer-events-none">
              <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-gray-500 uppercase tracking-widest flex items-center gap-2">
                  <ScanLine size={14} /> Network Sentinel
                </span>
                <span className="font-mono text-xs text-flow-cyan tracking-widest">ACTIVE COMPUTE</span>
              </div>
              
              <div className="flex-1 flex flex-col justify-end gap-2 relative">
                {/* Simulated log entries */}
                {[...Array(5)].map((_, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + Math.random() * 0.5 }}
                    className="flex justify-between font-mono text-[10px] sm:text-xs text-gray-400 py-2 border-b border-white/5"
                  >
                    <span className="text-gray-600">[{new Date().toISOString().split('T')[1].substring(0,8)}]</span>
                    <span className="flex-1 px-4 truncate">IP packets intercepted from node {Math.floor(Math.random()*255)}...</span>
                    <span className="text-flow-cyan">CLEARED</span>
                  </motion.div>
                ))}
              </div>
              
              {/* Animated scan line */}
              <motion.div 
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-flow-cyan to-transparent opacity-50 shadow-[0_0_15px_#00f0ff]"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 4, ease: "linear", repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Side Cards */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={StaggerContainer}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <motion.div variants={FadeInUp} className="glass-panel p-6 rounded-2xl border-white/5 h-full relative group overflow-hidden">
              <div className="absolute inset-0 bg-flow-magenta/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <ShieldAlert size={24} className="text-flow-magenta mb-4" />
              <h4 className="font-display text-lg mb-2">Zero-Day Immunity</h4>
              <p className="font-sans font-light text-sm text-gray-400">Flow analyzes behavior heuristics directly at the NIC level before data reaches the CPU.</p>
            </motion.div>
            
            <motion.div variants={FadeInUp} className="glass-panel p-6 rounded-2xl border-white/5 h-full relative group overflow-hidden">
              <div className="absolute inset-0 bg-flow-violet/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Lock size={24} className="text-flow-violet mb-4" />
              <h4 className="font-display text-lg mb-2">Quantum Encryption</h4>
              <p className="font-sans font-light text-sm text-gray-400">Post-quantum cryptography across all inter-node communication lines natively.</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
