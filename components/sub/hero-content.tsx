"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

const HeroContent = () => {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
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
      className="flex flex-row items-center justify-center px-20 mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="moving-border-container Welcome-box py-[1px] px-[1px] border border-[#7042f88b] opacity-[0.9] rounded-full overflow-hidden"
        >
          <div className="moving-border-gradient" />
          <div className="moving-border-content px-[20px] py-[10px] rounded-full flex items-center justify-center gap-2">
            <SparklesIcon className="text-[#b49bff] h-5 w-5" />
            <h1 className="Welcome-text text-[13px]">
              Fullstack Developer Portfolio
            </h1>
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-6xl font-bold text-white max-w-[600px] w-auto h-auto"
        >
          <span>
            Providing
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {" "}
              the best{" "}
            </span>
            project experience.
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-gray-400 my-5 max-w-[600px]"
        >
          I&apos;m a Full Stack Software Developer with experience in Website,
          Mobile, and Software development. Check out my projects and skills.
        </motion.p>

        <motion.button
          ref={buttonRef}
          onClick={handleOpen}
          variants={slideInFromLeft(1)}
          className="py-2 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px] px-6 font-bold"
        >
          Learn more
        </motion.button>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center relative"
      >
        {/* Sublte Rotating Background Glow/Circle */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-[550px] h-[550px] rounded-full border-[1px] border-[#7042f840] opacity-20 pointer-events-none"
          style={{
            background: "conic-gradient(from 0deg, transparent 0%, rgba(112,66,248,0.3) 50%, transparent 100%)",
            maskImage: "radial-gradient(circle, transparent 40%, black 100%)",
            WebkitMaskImage: "radial-gradient(circle, transparent 40%, black 100%)"
          }}
        />

        {/* Stable Native Background Image */}
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={650}
          width={650}
          draggable={false}
          className="select-none relative z-10"
        />
      </motion.div>

      {/* Genie Effect Overlay */}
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
            className="w-[90%] max-w-[500px] h-auto moving-border-container rounded-[30px] pointer-events-auto shadow-[0_0_80px_rgba(112,66,248,0.5)] relative overflow-hidden"
          >
            <div className="moving-border-gradient transition-opacity duration-500" />
            <div className="moving-border-content rounded-[30px] p-10 bg-[#030014]/30 backdrop-blur-2xl relative z-10 w-full h-full">
            {/* Close Button */}
            <button 
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="absolute top-6 right-6 p-2 rounded-full bg-[#7042f820] text-white hover:bg-[#7042f840] transition-colors z-[101]"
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
    </motion.div>
  );
};

export default HeroContent;
