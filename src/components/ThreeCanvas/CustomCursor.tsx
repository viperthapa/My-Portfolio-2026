import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Motion values for tracking cursor position
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Apply smooth springs to make trailing elastic and cinematic
  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if the user device is touch-capable
    const checkTouchDevice = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(hasTouch);
    };

    checkTouchDevice();

    if (isMobile) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Dynamic hover listeners for links, buttons, and custom triggers
    const addHoverListeners = () => {
      const clickables = document.querySelectorAll('a, button, input, [role="button"], textarea, select');
      
      clickables.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    
    // Set up hover checks
    addHoverListeners();

    // Re-verify clickables on DOM mutation shifts (e.g. opening chatbots or new pages)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      observer.disconnect();
    };
  }, [cursorX, cursorY, isVisible, isMobile]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* Outer digital HUD trailing circle ring */}
      <motion.div
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 select-none ${
          isHovered 
            ? 'border-cyber-cyan bg-cyber-cyan/5 w-12 h-12 shadow-[0_0_12px_rgba(0,245,212,0.4)]' 
            : 'border-cyber-purple bg-transparent'
        }`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 250 }}
      >
        {/* HUD Crosshair markings on outer ring */}
        <span className={`absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-1.5 ${isHovered ? 'bg-cyber-cyan' : 'bg-cyber-purple/50'}`}></span>
        <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-1.5 ${isHovered ? 'bg-cyber-cyan' : 'bg-cyber-purple/50'}`}></span>
        <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-[1px] w-1.5 ${isHovered ? 'bg-cyber-cyan' : 'bg-cyber-purple/50'}`}></span>
        <span className={`absolute right-0 top-1/2 -translate-y-1/2 h-[1px] w-1.5 ${isHovered ? 'bg-cyber-cyan' : 'bg-cyber-purple/50'}`}></span>
      </motion.div>

      {/* Inner sharp pinpoint core dot */}
      <motion.div
        className={`fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 select-none ${
          isHovered ? 'bg-cyber-pink shadow-[0_0_8px_rgba(247,37,133,0.8)] scale-125' : 'bg-cyber-cyan shadow-[0_0_6px_rgba(0,245,212,0.8)]'
        }`}
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </>
  );
};
export default CustomCursor;
