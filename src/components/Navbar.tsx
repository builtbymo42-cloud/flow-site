import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navLinks = ['Infrastructure', 'Security', 'Performance', 'Developers', 'Enterprise', 'Contact'];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(link => link.toLowerCase());
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if top of viewport is within the section bounds ideally
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = section;
          }
        }
      }
      
      if (window.scrollY === 0) current = '';
      
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-[#020202]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a 
          href="#hero" 
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-flow-cyan to-flow-magenta flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(255,0,60,0.5)] transition-shadow duration-300">
            <div className="w-6 h-6 bg-[#020202] rounded-sm relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-flow-cyan/20 to-flow-magenta/20 blur-sm" />
            </div>
          </div>
          <span className="font-display font-light text-xl tracking-[0.2em] text-white">FLOW</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`text-xs font-mono uppercase tracking-widest transition-colors duration-300 relative group ${
                activeSection === link.toLowerCase() ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link}
              <span className={`absolute -bottom-2 left-0 h-[1px] bg-gradient-to-r from-flow-cyan to-flow-magenta transition-all duration-300 ${
                activeSection === link.toLowerCase() ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-400 hover:text-white transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <motion.div 
        className="md:hidden absolute top-full left-0 right-0 bg-[#020202]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: mobileMenuOpen ? 'auto' : 0, opacity: mobileMenuOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-sm font-mono uppercase tracking-widest py-2 border-b border-white/5 transition-colors ${
                activeSection === link.toLowerCase() ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {link}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.header>
  );
}
