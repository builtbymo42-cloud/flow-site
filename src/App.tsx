import React, { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Infrastructure } from './components/Infrastructure';
import { Security } from './components/Security';
import { Performance } from './components/Performance';
import { Developers } from './components/Developers';
import { Enterprise } from './components/Enterprise';
import { FinalCta } from './components/FinalCta';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [appInit, setAppInit] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!appInit && (
          <LoadingScreen onComplete={() => setAppInit(true)} />
        )}
      </AnimatePresence>

      <CursorGlow />
      
      <div className={`transition-opacity duration-1000 ${appInit ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'}`}>
        <Navbar />
        
        <main>
          <Hero />
          
          <div className="relative bg-[#020202]">
             {/* Subdued ambient noise overlay for dark sections */}
             <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
             
             <Infrastructure />
             <Security />
             <Performance />
             <Developers />
             <Enterprise />
             <FinalCta />
          </div>
        </main>
        
        {/* Simple Footer */}
        <footer className="bg-black py-12 border-t border-white/5 text-center flex flex-col items-center">
           <div className="font-display tracking-[0.3em] font-light text-white mb-4">FLOW</div>
           <p className="font-sans text-xs text-gray-600">© 2055 Flow Data Systems, Global Orbit.</p>
           <div className="flex gap-4 mt-6 text-xs text-gray-500 font-mono">
              <a href="#" className="hover:text-flow-cyan transition-colors">PRIVACY</a>
              <a href="#" className="hover:text-flow-magenta transition-colors">TERMS</a>
              <a href="#" className="hover:text-flow-violet transition-colors">STATUS</a>
           </div>
        </footer>
      </div>
    </>
  );
}
