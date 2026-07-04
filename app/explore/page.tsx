"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { AMBASSADOR_ROLES, INTERNSHIPS } from "@/constants";

const TIMELINE_DATA = [
  { isHeader: true, title: "Community Leadership" },
  ...AMBASSADOR_ROLES.map(r => ({ ...r, type: "role" })),
  { isHeader: true, title: "Professional Internships" },
  ...INTERNSHIPS.map(i => ({ ...i, type: "internship" }))
];

const CarCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    let lastX = -100;
    let lastY = -100;
    
    const updatePosition = (e: MouseEvent) => {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        // Calculate angle (0 degrees is up for emojis usually, so we adjust by +90)
        let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        setRotation(angle);
      }
      
      setPosition({ x: e.clientX, y: e.clientY });
      lastX = e.clientX;
      lastY = e.clientY;
    };

    window.addEventListener("mousemove", updatePosition);
    return () => window.removeEventListener("mousemove", updatePosition);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none text-5xl filter drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] hidden md:block"
      animate={{ 
        x: position.x - 24, // center the emoji 
        y: position.y - 24, 
        rotate: rotation 
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.1 }}
    >
      🏎️
    </motion.div>
  );
};

const TimelineItem = ({ data, index, isLeft }: { data: any, index: number, isLeft: boolean }) => {
  const [isHovered, setIsHovered] = useState(false);

  if (data.isHeader) {
    return (
      <div className="w-full py-16 flex justify-center z-10 relative">
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center drop-shadow-[0_0_15px_rgba(112,66,248,0.5)] bg-[#030014]/50 backdrop-blur-md px-8 py-4 rounded-full border border-purple-500/20">
          {data.title}
        </h2>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full flex justify-center md:justify-between items-center relative z-10 px-4 md:px-0 my-8 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      <div className="hidden md:block md:w-[45%]" />

      {/* Bus Stop Node on the road */}
      <motion.div 
        animate={{
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? "#06b6d4" : "#030014",
          borderColor: isHovered ? "#a855f7" : "rgba(34, 211, 238, 0.5)"
        }}
        className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-4 items-center justify-center shadow-[0_0_15px_rgba(0,255,255,0.5)] z-20 transition-colors duration-300"
      >
        {/* Bus Stop Icon */}
        <span className="text-[10px]">🚏</span>
      </motion.div>

      <motion.div
        animate={{
          scale: isHovered ? 1.05 : 1,
          opacity: isHovered ? 1 : 0.8,
          x: isHovered ? 0 : (isLeft ? -10 : 10),
          filter: isHovered ? "drop-shadow(0 0 30px rgba(6, 182, 212, 0.4))" : "drop-shadow(0 0 0px rgba(0,0,0,0))"
        }}
        transition={{ duration: 0.3, type: "spring" }}
        className={`w-full md:w-[45%] moving-border-container rounded-[20px] overflow-hidden cursor-none ${
          isLeft ? "md:mr-auto" : "md:ml-auto"
        }`}
      >
        <div className="moving-border-gradient opacity-30" />
        <div className="moving-border-content bg-[#030014]/90 backdrop-blur-xl p-8 rounded-[20px] flex flex-col gap-4 h-full transition-all duration-300 border border-white/5">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-white/10 p-3 flex shrink-0 items-center justify-center border border-cyan-400/30">
              <Image src={data.icon} alt={data.title} width={40} height={40} className="object-contain" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">{data.title}</h3>
              <p className="text-cyan-400 font-bold text-sm uppercase tracking-widest mt-2">
                {data.company}
              </p>
            </div>
          </div>
          
          <motion.div
            animate={{
              height: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0,
              marginTop: isHovered ? "1rem" : 0
            }}
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <p className="text-gray-300 leading-relaxed text-sm md:text-base border-t border-white/10 pt-4">
              {data.description}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default function ExplorePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen w-full bg-[#030014] relative overflow-hidden py-24 md:cursor-none">
      <CarCursor />

      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8 relative z-50 sticky top-10 w-fit"
        >
          <Link 
            href="/#experience" 
            className="inline-flex items-center gap-2 text-white hover:text-cyan-400 transition-colors py-3 px-6 rounded-full bg-[#030014]/80 hover:bg-white/10 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-md font-bold md:cursor-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
            Back to Timeline
          </Link>
        </motion.div>

        <div className="relative mt-20" ref={containerRef}>
          {/* Snake Road Background */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full z-0 hidden md:block w-[300px]">
            <svg className="w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 300 2000">
              {/* Thick dark road */}
              <path 
                d="M 150 0 C 250 200, 50 400, 150 600 C 250 800, 50 1000, 150 1200 C 250 1400, 50 1600, 150 1800 C 250 2000, 150 2000, 150 2000" 
                stroke="#1f2937" 
                strokeWidth="40" 
                fill="none" 
                vectorEffect="non-scaling-stroke"
              />
              {/* Glowing borders of road */}
              <path 
                d="M 150 0 C 250 200, 50 400, 150 600 C 250 800, 50 1000, 150 1200 C 250 1400, 50 1600, 150 1800 C 250 2000, 150 2000, 150 2000" 
                stroke="rgba(6, 182, 212, 0.3)" 
                strokeWidth="44" 
                fill="none" 
                vectorEffect="non-scaling-stroke"
              />
              {/* Dashed center line */}
              <path 
                d="M 150 0 C 250 200, 50 400, 150 600 C 250 800, 50 1000, 150 1200 C 250 1400, 50 1600, 150 1800 C 250 2000, 150 2000, 150 2000" 
                stroke="#facc15" 
                strokeWidth="2" 
                strokeDasharray="15 15"
                fill="none" 
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="flex flex-col gap-10 py-32 relative z-10">
            {TIMELINE_DATA.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <TimelineItem key={index} data={item} index={index} isLeft={isLeft} />
              );
            })}
          </div>

          {/* Suggested Skills Section */}
          <div className="w-full flex flex-col items-center justify-center mt-32 mb-20 relative z-10">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-4 bg-[#030014] p-4 rounded-full border border-purple-500/20">
              <span className="w-10 h-1.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full shadow-[0_0_10px_rgba(112,66,248,0.5)]" />
              Core Competencies
              <span className="w-10 h-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            </h2>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
              {[
                "Community Leadership", "Technical Mentorship", "Public Speaking", 
                "Event Management", "Cloud Computing (AWS)", "Full Stack Development", 
                "Software Development", "Web Development", "Technical Documentation", 
                "Team Collaboration", "Project Management", "Problem Solving"
              ].map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="px-6 py-3 rounded-full bg-[#030014]/80 border border-white/10 text-gray-300 font-medium hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all md:cursor-none backdrop-blur-sm"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
