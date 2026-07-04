"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { EXPERIENCE } from "@/constants";
import Image from "next/image";

export const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section
      id="experience"
      className="flex flex-col items-center justify-center py-20 pb-40 w-full relative z-[20]"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        My Experience & Journey
      </h1>

      <div ref={containerRef} className="w-full max-w-[1000px] mt-10 flex flex-col items-center justify-center relative">
        {/* Animated Snake Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full z-0 hidden md:block w-[100px]">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 1000">
            {/* Background faint line */}
            <path 
              d="M 50 0 C 90 125, 10 250, 50 375 C 90 500, 10 625, 50 750 C 90 875, 10 1000, 50 1125" 
              stroke="rgba(112,66,248,0.2)" 
              strokeWidth="2" 
              fill="none" 
              vectorEffect="non-scaling-stroke" 
            />
            {/* Animated bright line */}
            <motion.path 
              d="M 50 0 C 90 125, 10 250, 50 375 C 90 500, 10 625, 50 750 C 90 875, 10 1000, 50 1125" 
              stroke="url(#gradient)" 
              strokeWidth="4" 
              fill="none" 
              vectorEffect="non-scaling-stroke" 
              className="drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]"
              style={{ pathLength: pathLength }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        {EXPERIENCE.map((exp, index) => (
          <div key={index} className={`flex w-full mb-12 justify-center md:justify-between items-center relative z-10 px-4 md:px-0 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
            
            {/* Timeline Dot (Desktop only) */}
            <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-[#030014] border-2 border-cyan-400 items-center justify-center shadow-[0_0_15px_rgba(0,255,255,0.5)] z-20">
              <div className="w-3 h-3 bg-purple-500 rounded-full" />
            </div>

            {/* Content Box */}
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className={`w-full md:w-[45%] moving-border-container rounded-[20px] overflow-hidden ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}
            >
              <div className="moving-border-gradient opacity-30" />
              <div className="moving-border-content bg-[#030014]/90 backdrop-blur-xl p-6 rounded-[20px] flex flex-col gap-3 h-full">
                <div className="flex items-center gap-4">
                  {exp.icon && (
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 p-2 flex shrink-0 items-center justify-center">
                      <Image src={exp.icon} alt={exp.title} width={40} height={40} className="object-contain" />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold text-sm">
                      {exp.company}
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm mt-2 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="mt-2 text-xs font-medium text-gray-500 uppercase tracking-widest border-t border-[#7042f830] pt-3">
                  {exp.date}
                </div>
              </div>
            </motion.div>

          </div>
        ))}
      </div>
    </section>
  );
};
