"use client";
import React from "react";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  const [mounted, setMounted] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const [origin, setOrigin] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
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
    <>
      <motion.div
        initial="hidden"
        animate="visible"
        className="flex flex-row items-center justify-center px-20 mt-40 w-full z-[20]"
      >
        <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
          <motion.div
            variants={slideInFromTop}
            className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
          >
            <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
            <h1 className="Welcome-text text-[13px]">
              Fullstack Developer Portfolio
            </h1>
          </motion.div>

          <motion.div
            variants={slideInFromLeft(0.5)}
            className="flex flex-col gap-6 mt-6 text-6xl font-extrabold text-white max-w-[600px] w-auto h-auto"
          >
            <span>
              Providing{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                the best
              </span>{" "}
              project experience.
            </span>
          </motion.div>

          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-lg text-gray-400 my-5 max-w-[600px] font-medium"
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
          {/* Rotating Chakravyuh Wheel */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-[600px] h-[600px] opacity-30 flex items-center justify-center pointer-events-none"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full text-[#7042f8]">
              {/* Outer complex rings */}
              <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1 2" />
              <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 5" />
              <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="0.1" />
              
              {/* Middle rings */}
              <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="5 3" />
              <circle cx="100" cy="100" r="65" fill="none" stroke="currentColor" strokeWidth="0.1" />
              
              {/* Inner rings */}
              <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="2 2" />
              
              {/* spokes */}
              {[...Array(24)].map((_, i) => (
                <line
                  key={i}
                  x1="100"
                  y1="100"
                  x2={100 + 95 * Math.cos((i * 15 * Math.PI) / 180)}
                  y2={100 + 95 * Math.sin((i * 15 * Math.PI) / 180)}
                  stroke="currentColor"
                  strokeWidth="0.05"
                  opacity="0.3"
                />
              ))}
            </svg>
          </motion.div>

          <Image
            src="/hero-bg.svg"
            alt="work icons"
            height={650}
            width={650}
            draggable={false}
            className="select-none relative z-10"
          />
        </motion.div>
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
            className="w-[90%] max-w-[500px] h-auto bg-[#030014]/98 backdrop-blur-3xl border border-[#7042f890] rounded-[30px] pointer-events-auto p-10 shadow-[0_0_80px_rgba(112,66,248,0.5)] relative overflow-hidden"
          >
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
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold text-sm uppercase tracking-wider">Shaurya Tiwari • Software Engineer</p>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-6 text-white">
                <div className="flex flex-col gap-4">
                  <p className="text-gray-200 leading-relaxed text-lg font-bold">
                    I am a passionate <span className="text-purple-400">Full Stack Software Developer</span> with a focus on building high-performance, scalable web applications and intuitive mobile experiences. 
                  </p>
                  <p className="text-gray-300 leading-relaxed text-[15px] font-medium">
                    With deep expertise in <span className="text-cyan-400">Next.js</span>, <span className="text-purple-400">React</span>, and <span className="text-cyan-400">Node.js</span>, I bridge the gap between complex backend architectures and pixel-perfect frontend designs. 
                    My journey is driven by a constant desire to solve real-world problems through clean, efficient code and modern design principles.
                  </p>
                  <p className="text-gray-300 leading-relaxed text-[15px] font-medium">
                    Whether it&apos;s architecting cloud-based solutions or crafting micro-animations for enhanced user engagement, I strive for excellence in every project. I am always exploring new technologies to stay at the forefront of the ever-evolving digital landscape.
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {[
                    "Full Stack Web",
                    "Mobile Development",
                    "UI/UX Design",
                    "Cloud Architecture",
                    "AI Integration",
                  ].map((tag) => (
                    <div key={tag} className="moving-border-container rounded-full">
                      <div className="moving-border-gradient"></div>
                      <div className="moving-border-content rounded-full px-4 py-1">
                        <span className="text-[12px] text-white font-black whitespace-nowrap">
                          {tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Backdrop blur when open */}
      {isOpen && mounted && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-xl pointer-events-auto"
        />
      )}
    </>
  );
};
