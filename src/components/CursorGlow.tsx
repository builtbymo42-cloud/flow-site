import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export function CursorGlow() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Smooth springs for cursor position
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);
  
  // Slower springs for trail
  const trailX = useSpring(0, { damping: 40, stiffness: 80 });
  const trailY = useSpring(0, { damping: 40, stiffness: 80 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Target elements that are clickable/interactive to expand the cursor
      const target = e.target as HTMLElement;
      const isInteractive = window.getComputedStyle(target).cursor === 'pointer' || 
                            target.tagName.toLowerCase() === 'button' || 
                            target.tagName.toLowerCase() === 'a';
      
      setIsHovering(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    cursorX.set(mousePosition.x);
    cursorY.set(mousePosition.y);
    trailX.set(mousePosition.x);
    trailY.set(mousePosition.y);
  }, [mousePosition, cursorX, cursorY, trailX, trailY]);

  // If not on a device with a fine pointer (like mobile touch), don't render
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden mix-blend-screen">
      {/* Primary cursor glow */}
      <motion.div
        className="absolute w-3 h-3 bg-white rounded-full mix-blend-screen"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          boxShadow: '0 0 10px 2px rgba(0, 240, 255, 0.4), 0 0 20px 4px rgba(255, 0, 60, 0.2)'
        }}
        animate={{
          scale: isHovering ? 2.5 : 1,
          opacity: isHovering ? 0.8 : 0.5
        }}
        transition={{ duration: 0.2 }}
      />
      
      {/* Trail/Ambient glow */}
      <motion.div
        className="absolute w-64 h-64 rounded-full mix-blend-screen"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, rgba(255, 0, 60, 0.05) 40%, transparent 70%)',
          filter: 'blur(20px)',
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0.8 : 0.4
        }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}
