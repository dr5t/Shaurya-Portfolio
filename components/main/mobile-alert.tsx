"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const MobileAlert = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      if (window.innerWidth < 768) {
        setIsMobile(true);
        document.body.style.overflow = "hidden";
      } else {
        setIsMobile(false);
        document.body.style.overflow = "unset";
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => {
      window.removeEventListener("resize", checkMobile);
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <AnimatePresence>
      {isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030014]/95 backdrop-blur-2xl"
        >
          <div className="flex flex-col items-center gap-6 p-8 text-center max-w-sm rounded-[30px] border border-white/10 bg-white/5 shadow-[0_0_50px_rgba(112,66,248,0.2)]">
            <div className="p-4 rounded-full bg-cyan-400/10 border border-cyan-400/20">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={1.5} 
                stroke="currentColor" 
                className="w-12 h-12 text-cyan-400"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 leading-tight">
              Desktop Experience Recommended
            </h2>
            
            <p className="text-gray-300 text-sm leading-relaxed">
              For the best visual and interactive experience, please switch your browser to <span className="font-bold text-white">Desktop Site</span> mode or view this portfolio on a larger screen.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
