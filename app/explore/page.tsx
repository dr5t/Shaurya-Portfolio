"use client";

import React, { useRef } from "react";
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

const TimelineItem = ({ data, index, isLeft }: { data: any, index: number, isLeft: boolean }) => {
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
    <motion.div
      initial="inactive"
      whileInView="active"
      viewport={{ amount: "some", margin: "-30% 0px -30% 0px" }}
      className={`w-full flex justify-center md:justify-between items-center relative z-10 px-4 md:px-0 my-8 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      <div className="hidden md:block md:w-[45%]" />

      <motion.div 
        variants={{
          inactive: { scale: 1, backgroundColor: "#030014", borderColor: "rgba(34, 211, 238, 0.5)" },
          active: { scale: 1.5, backgroundColor: "#06b6d4", borderColor: "#a855f7" }
        }}
        className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-2 items-center justify-center shadow-[0_0_15px_rgba(0,255,255,0.5)] z-20 transition-colors duration-300"
      >
        <div className="w-2 h-2 bg-white rounded-full" />
      </motion.div>

      <motion.div
        variants={{
          inactive: { scale: 0.9, opacity: 0.6, x: isLeft ? -20 : 20 },
          active: { scale: 1.05, opacity: 1, x: 0, filter: "drop-shadow(0 0 30px rgba(6, 182, 212, 0.4))" }
        }}
        transition={{ duration: 0.5, type: "spring" }}
        className={`w-full md:w-[45%] moving-border-container rounded-[20px] overflow-hidden ${
          isLeft ? "md:mr-auto" : "md:ml-auto"
        }`}
      >
        <div className="moving-border-gradient opacity-30" />
        <div className="moving-border-content bg-[#030014]/90 backdrop-blur-xl p-8 rounded-[20px] flex flex-col gap-4 h-full transition-all duration-300">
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
            variants={{
              inactive: { height: 0, opacity: 0, marginTop: 0 },
              active: { height: "auto", opacity: 1, marginTop: "1rem" }
            }}
            className="overflow-hidden"
          >
            <p className="text-gray-300 leading-relaxed text-sm md:text-base border-t border-white/10 pt-4">
              {data.description}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function ExplorePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen w-full bg-[#030014] relative overflow-hidden py-24">
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none" />

      {/* The Spaceship Cursor */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] hidden md:flex pointer-events-none mix-blend-screen">
        <motion.div 
          animate={{ y: [0, -10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/80 to-cyan-500/80 p-1 shadow-[0_0_50px_rgba(112,66,248,0.8)] flex items-center justify-center relative overflow-hidden backdrop-blur-md border border-white/20"
        >
          <div className="w-full h-full bg-[#030014]/50 rounded-full flex items-center justify-center border-2 border-cyan-400/50">
            <div className="w-8 h-8 rounded-full bg-cyan-400 shadow-[0_0_30px_#06b6d4] animate-pulse flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
          {/* Thruster exhaust effect */}
          <div className="absolute -top-4 w-4 h-10 bg-gradient-to-t from-cyan-400 to-transparent blur-[4px]" />
          <div className="absolute -bottom-4 w-4 h-10 bg-gradient-to-b from-purple-500 to-transparent blur-[4px]" />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8 relative z-50 sticky top-10"
        >
          <Link 
            href="/#experience" 
            className="inline-flex items-center gap-2 text-white hover:text-cyan-400 transition-colors py-3 px-6 rounded-full bg-[#030014]/80 hover:bg-white/10 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-md font-bold"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
            Back to Timeline
          </Link>
        </motion.div>

        <div className="relative mt-20" ref={containerRef}>
          {/* Central Track Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full z-0 hidden md:block w-[2px]">
            <div className="w-full h-full bg-gradient-to-b from-purple-500/20 via-cyan-500/20 to-purple-500/20" />
            {/* The animated fill line */}
            <motion.div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-purple-500 to-cyan-400 shadow-[0_0_20px_#06b6d4]"
              style={{ height: useTransform(pathLength, [0, 1], ["0%", "100%"]) }}
            />
          </div>

          <div className="flex flex-col gap-10 py-32">
            {TIMELINE_DATA.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <TimelineItem key={index} data={item} index={index} isLeft={isLeft} />
              );
            })}
          </div>

          {/* Suggested Skills Section */}
          <div className="w-full flex flex-col items-center justify-center mt-32 mb-20 relative z-10">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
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
                  className="px-6 py-3 rounded-full bg-[#030014]/80 border border-white/10 text-gray-300 font-medium hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all cursor-default backdrop-blur-sm"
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
