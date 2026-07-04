"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const AboutMeGenie = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [buttonRect, setButtonRect] = useState<DOMRect | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleOpen = () => {
    if (buttonRef.current) {
      setButtonRect(buttonRef.current.getBoundingClientRect());
    }
    setIsOpen(true);
  };

  return (
    <>
      <button
        ref={buttonRef}
        onClick={handleOpen}
        className="py-2 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px] px-6 font-bold relative z-10"
      >
        Learn more
      </button>

      {/* SVG Filter Definition for the Genie Warp */}
      <svg className="hidden fixed -z-50 w-0 h-0">
        <defs>
          <filter id="genie-warp" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise" />
            <feDisplacementMap 
              in="SourceGraphic" 
              in2="noise" 
              scale="0" 
              xChannelSelector="R" 
              yChannelSelector="G" 
              id="genie-displacement" 
            />
          </filter>
        </defs>
      </svg>

      <AnimatePresence>
        {isOpen && buttonRect && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            {/* Dark Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
              onClick={() => setIsOpen(false)}
            />

            {/* Warped Detail Card */}
            <motion.div
              initial={{
                scaleX: 0.02,
                scaleY: 0.02,
                opacity: 0,
                x: buttonRect.left + buttonRect.width / 2 - (typeof window !== "undefined" ? window.innerWidth / 2 : 0),
                y: buttonRect.top + buttonRect.height / 2 - (typeof window !== "undefined" ? window.innerHeight / 2 : 0),
                filter: "url(#genie-warp)",
              }}
              animate={{
                scaleX: 1,
                scaleY: 1,
                opacity: 1,
                x: 0,
                y: 0,
                filter: "url(#genie-warp)",
              }}
              exit={{
                scaleX: 0.02,
                scaleY: 0.02,
                opacity: 0,
                x: buttonRect.left + buttonRect.width / 2 - (typeof window !== "undefined" ? window.innerWidth / 2 : 0),
                y: buttonRect.top + buttonRect.height / 2 - (typeof window !== "undefined" ? window.innerHeight / 2 : 0),
                filter: "url(#genie-warp)",
              }}
              onUpdate={(latest) => {
                // Dynamically modify the SVG displacement scale based on the physical scale of the modal
                // This creates the authentic liquid "suction" effect as it minimizes!
                const displacement = document.getElementById("genie-displacement");
                if (displacement && typeof latest.scaleX === 'number') {
                  const warpIntensity = (1 - latest.scaleX) * 200; // Strong displacement at small scale
                  displacement.setAttribute("scale", warpIntensity.toString());
                }
              }}
              transition={{
                type: "tween",
                ease: [0.68, -0.6, 0.32, 1.6], // Springy cubic-bezier
                duration: 0.7
              }}
              className="w-[90%] max-w-[500px] h-auto moving-border-container rounded-[30px] pointer-events-auto shadow-[0_0_80px_rgba(112,66,248,0.5)] relative overflow-hidden"
              style={{
                willChange: "transform, opacity, filter"
              }}
            >
              <div className="moving-border-gradient" />
              <div className="moving-border-content rounded-[30px] p-10 bg-[#030014]/60 backdrop-blur-2xl relative z-10 w-full h-full border border-[#7042f830]">
                
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close"
                  className="absolute top-6 right-6 p-2 rounded-full bg-[#7042f820] text-white hover:bg-[#7042f850] transition-colors z-[101]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="flex flex-col gap-8">
                  {/* Header */}
                  <div>
                    <h2 className="text-4xl font-black text-white mb-2 leading-tight">About Me</h2>
                    <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold text-sm uppercase tracking-wider">Shaurya Tiwari • Software Developer</p>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-4 text-gray-200 text-[15px] leading-relaxed">
                    <p>
                      I am a passionate <span className="text-purple-400 font-semibold">Full Stack Developer</span> and Software Developer with a deep obsession for building high-performance, visually stunning digital experiences. My journey is driven by the mission to bridge the gap between complex backend architecture and seamless, intuitive user interfaces.
                    </p>
                    <p>
                      Specializing in the <span className="text-cyan-400 font-semibold">MERN Stack</span> and Next.js, I thrive on solving intricate problems with clean, scalable code. I believe that software isn&apos;t just about functionality; it&apos;s about creating an emotional connection through design, motion, and speed.
                    </p>
                    <p>
                      When I&apos;m not coding, I&apos;m exploring the latest in <span className="text-purple-300">AI integration</span>, cloud computing, and interactive 3D web technologies. My goal is to push the boundaries of what&apos;s possible on the web, one project at a time.
                    </p>
                  </div>

                  {/* Resume Button */}
                  <div className="flex pt-4 border-t border-[#7042f830] w-full">
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 button-primary text-center text-white cursor-pointer rounded-lg font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(112,66,248,0.2)]"
                    >
                      <span>Download my Resume</span>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
