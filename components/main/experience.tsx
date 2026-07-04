"use client";

import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE } from "@/constants";
import Image from "next/image";

export const Experience = () => {
  return (
    <section
      id="experience"
      className="flex flex-col items-center justify-center py-20 pb-40 w-full relative z-[20]"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        My Experience & Journey
      </h1>

      <div className="w-full max-w-[1000px] mt-10 flex flex-col items-center justify-center relative">
        {/* The central vertical line */}
        <div className="absolute left-1/2 md:left-1/2 transform -translate-x-1/2 w-[2px] h-full bg-gradient-to-b from-purple-500 via-cyan-500 to-transparent opacity-30 z-0 hidden md:block" />
        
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
              viewport={{ once: true, margin: "-100px" }}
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
