"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";
import Image from "next/image";
import { LiquidMetalButton } from "./liquid-metal-button";
import { CornerButton } from "./corner-button";
import { FlipText } from "./flip-text";

const HeroContent = () => {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Cycling phrases state
  const [phraseIndex, setPhraseIndex] = useState(0);
  const phrases = [
    "Providing the best project experience.",
    "Providing the fastest project experience.",
    "Providing the cleanest project experience.",
    "Providing the coolest project experience."
  ];

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleOpen = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
    }
    setIsOpen(true);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-row items-center justify-center px-4 md:px-20 mt-20 w-full z-[20] gap-2 md:gap-10"
    >
      <div className="w-[58%] md:w-1/2 flex flex-col gap-3 md:gap-5 justify-center m-auto text-start">
        <div className="flex flex-col gap-1 items-start w-full">
          <motion.div
            variants={slideInFromTop}
            className="moving-border-container Welcome-box py-[1px] px-[1px] border border-[#7042f88b] opacity-[0.9] rounded-full overflow-hidden"
          >
            <div className="moving-border-gradient" />
            <div className="moving-border-content px-3 py-1.5 md:px-[20px] md:py-[10px] rounded-full flex items-center justify-center gap-2">
              <h1 className="Welcome-text text-[10px] md:text-[13px]">
                Fullstack Developer Portfolio
              </h1>
            </div>
          </motion.div>

          <motion.div
            variants={slideInFromLeft(0.5)}
            className="max-w-[600px] w-auto min-h-[96px] md:min-h-[225px] flex items-center text-start"
          >
            <FlipText
              key={phraseIndex}
              duration={1.2}
              loop={false}
              className="text-xl sm:text-3xl md:text-6xl font-bold text-white leading-tight"
            >
              {phrases[phraseIndex]}
            </FlipText>
          </motion.div>
        </div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-xs sm:text-sm md:text-lg text-gray-400 my-2 md:my-5 max-w-[600px]"
        >
          I&apos;m a Full Stack Software Developer with experience in Website,
          Mobile, and Software development. Check out my projects and skills.
        </motion.p>

        <motion.div variants={slideInFromLeft(1)} className="mx-0 max-w-[120px] sm:max-w-[200px] w-full">
          <LiquidMetalButton
            ref={buttonRef}
            onClick={handleOpen}
            size="sm"
            className="w-full"
          >
            Learn more
          </LiquidMetalButton>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-[42%] md:w-1/2 h-full flex justify-end md:justify-center items-center relative"
      >
        
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-[140px] h-[140px] sm:w-[350px] sm:h-[350px] md:w-[550px] md:h-[550px] rounded-full border-[1px] border-[#7042f840] opacity-20 pointer-events-none"
          style={{
            background: "conic-gradient(from 0deg, transparent 0%, rgba(112,66,248,0.3) 50%, transparent 100%)",
            maskImage: "radial-gradient(circle, transparent 40%, black 100%)",
            WebkitMaskImage: "radial-gradient(circle, transparent 40%, black 100%)"
          }}
        />

        
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={650}
          width={650}
          className="select-none relative z-10 w-full h-auto max-w-[140px] sm:max-w-[500px] md:max-w-[650px] object-contain"
        />
      </motion.div>

      
      {mounted && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ 
              scaleX: 0.1,
              scaleY: 0.1,
              skewX: 10,
              rotate: 5,
              opacity: 0,
              x: origin.x - window.innerWidth / 2,
              y: origin.y - window.innerHeight / 2,
              filter: "blur(20px)"
            }}
            animate={{ 
              scaleX: isOpen ? 1 : 0.05, 
              scaleY: isOpen ? 1 : 0.05,
              skewX: isOpen ? 0 : 10,
              rotate: isOpen ? 0 : 5,
              opacity: isOpen ? 1 : 0,
              x: isOpen ? 0 : origin.x - window.innerWidth / 2,
              y: isOpen ? 0 : origin.y - window.innerHeight / 2,
              filter: isOpen ? "blur(0px)" : "blur(20px)"
            }}
            transition={{ 
              type: "spring",
              damping: 30,
              stiffness: 100,
              mass: 1,
              opacity: { duration: 0.2 },
              filter: { duration: 0.3 },
              x: { type: "tween", ease: [0.68, -0.6, 0.32, 1.6] as any, duration: 0.6 },
              y: { type: "tween", ease: [0.68, -0.6, 0.32, 1.6] as any, duration: 0.6 }
            }}
            className="w-[90%] max-w-[500px] h-auto max-h-[85vh] moving-border-container rounded-[30px] pointer-events-auto shadow-[0_0_80px_rgba(112,66,248,0.5)] relative overflow-hidden flex flex-col"
          >
            <div className="moving-border-gradient transition-opacity duration-500" />
            <div className="moving-border-content rounded-[30px] p-6 md:p-10 bg-[#030014]/30 backdrop-blur-2xl relative z-10 w-full h-full overflow-y-auto">
            
            <button 
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 rounded-full bg-[#7042f820] text-white hover:bg-[#7042f840] transition-colors z-[101]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex flex-col gap-8">
              
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight pr-8">About Me</h2>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold text-sm uppercase tracking-wider">Your Name • Software Developer</p>
              </div>

              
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

              
              <div className="flex pt-4 border-t border-[#7042f830] w-full">
                <CornerButton
                  as="button"
                  onClick={() => alert("Add your resume PDF at /public/resume.pdf and update this handler.")}
                  className="w-full font-bold"
                  accentColor="#a855f7"
                  icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 stroke-current fill-none">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                  }
                >
                  Download my Resume
                </CornerButton>
              </div>
            </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default HeroContent;
