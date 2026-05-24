import React from 'react';
import { motion } from 'motion/react';
import { FadeInUp } from '../utils/animations';
import { Terminal } from 'lucide-react';

const codeSnippet = `import { Flow } from '@flow/core';

// Initialize sentient perimeter
const perimeter = new Flow.Perimeter({
  apiKey: process.env.FLOW_KEY,
  region: 'global',
  autonomous: true
});

// Route quantum-encrypted traffic
await perimeter.createRoute({
  source: '*/ai-inference',
  target: 'node-cluster-alfa',
  acceleration: 'tensor',
  rules: [Flow.Rules.StrictZeroTrust]
});

console.log("Infrastructure deployed in 12ms.");`;

export function Developers() {
  return (
    <section id="developers" className="py-32 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[600px] bg-gradient-radial from-flow-cyan/5 to-transparent blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={FadeInUp}
          className="order-2 lg:order-1 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-6xl font-display font-light mb-6">
            <span className="text-white">API-First.</span> <br />
            <span className="text-gray-500">Terminal native.</span>
          </h2>
          <p className="text-gray-400 text-lg font-light mb-10 max-w-xl text-center md:text-left">
            Declarative infrastructure as code. Deploy planetary-scale networks with three lines of TypeScript. No dashboards required.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#" className="flex-1 sm:flex-none px-6 py-3 bg-white text-black hover:bg-gray-200 transition-colors rounded-full font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 shrink-0">
              <Terminal size={14} /> Read the Docs
            </a>
            <a href="#" className="flex-1 sm:flex-none px-6 py-3 glass-panel text-white hover:bg-white/5 transition-colors rounded-full font-mono text-xs uppercase tracking-widest text-center shrink-0">
              View GitHub
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={FadeInUp}
          className="order-1 lg:order-2 glass-panel rounded-xl overflow-hidden border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
        >
          {/* Terminal Header */}
          <div className="bg-black/50 px-4 py-3 border-b border-white/5 flex items-center gap-2">
             <div className="flex gap-2.5">
               <div className="w-3 h-3 rounded-full bg-red-500/80" />
               <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
               <div className="w-3 h-3 rounded-full bg-green-500/80" />
             </div>
             <div className="mx-auto font-mono text-[10px] text-gray-500 tracking-wider">flow/config.ts</div>
          </div>
          
          {/* Editor Body */}
          <div className="p-6 relative text-left">
            <pre className="font-mono text-xs sm:text-sm text-gray-300 leading-relaxed overflow-x-auto scrollbar-hide">
              <code dangerouslySetInnerHTML={{ __html: highlightCode(codeSnippet) }} />
            </pre>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-flow-cyan/5 pointer-events-none opacity-50" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// Very simple naive syntax highlighter for visual effect
function highlightCode(code: string) {
  return code
    .replace(/import|from|const|new|await|console|return/g, '<span class="text-pink-400">$&</span>')
    .replace(/Flow|Perimeter|Rules/g, '<span class="text-flow-cyan">$&</span>')
    .replace(/'[^']*'/g, '<span class="text-green-400">$&</span>')
    .replace(/\/\/.*/g, '<span class="text-gray-500">$&</span>')
    .replace(/({|})/g, '<span class="text-gray-300">$&</span>')
    .replace(/(\w+)(?=\s*:)/g, '<span class="text-blue-300">$&</span>');
}
