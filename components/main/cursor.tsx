"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const Cursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  
  const springConfig = { damping: 25, stiffness: 400, mass: 0.2 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      setIsMobile(true);
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 10); 
      cursorY.set(e.clientY - 10);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    document.body.addEventListener("mouseenter", handleMouseEnter);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    setIsVisible(true);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!isVisible || isMobile) return null;

  return (
    <>
      
      <motion.div
        className="fixed top-0 left-0 w-5 h-5 rounded-full bg-[#7042f8] pointer-events-none z-[9999] mix-blend-screen shadow-[0_0_15px_#7042f8]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
      
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 -ml-[22px] -mt-[22px] rounded-full bg-[#7042f8] opacity-30 blur-[12px] pointer-events-none z-[9998]"
        style={{
          x: smoothX,
          y: smoothY,
        }}
      />
    </>
  );
};
