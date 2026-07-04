"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { AMBASSADOR_ROLES, INTERNSHIPS } from "@/constants";

const ExperienceCard = ({ data, index }: { data: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5, type: "spring" }}
      className="moving-border-container rounded-xl overflow-hidden group hover:scale-[1.02] transition-transform duration-300 h-full"
    >
      <div className="moving-border-gradient opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="moving-border-content bg-[#030014]/90 backdrop-blur-xl p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5 h-full rounded-xl">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-white/5 p-3 flex shrink-0 items-center justify-center border border-[#7042f850] shadow-[0_0_15px_rgba(112,66,248,0.2)]">
          <Image src={data.icon} alt={data.title} width={40} height={40} className="object-contain" />
        </div>
        <div className="flex flex-col justify-center h-full">
          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors leading-tight mb-2">{data.title}</h3>
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold text-sm uppercase tracking-wider">
            {data.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default function ExplorePage() {
  return (
    <main className="min-h-screen w-full bg-[#030014] relative overflow-hidden py-24">
      {/* Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link 
            href="/#experience" 
            className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors py-2 px-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
            </svg>
            Back to Timeline
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-[50px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-4">
            Extended Journey
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            A deeper dive into my community leadership, ambassador programs, and professional internships.
          </p>
        </motion.div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
            <span className="w-10 h-1.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full shadow-[0_0_10px_rgba(112,66,248,0.5)]" />
            Community Leadership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AMBASSADOR_ROLES.map((role, index) => (
              <ExperienceCard key={index} data={role} index={index} />
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-4">
            <span className="w-10 h-1.5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full shadow-[0_0_10px_rgba(112,66,248,0.5)]" />
            Professional Internships
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERNSHIPS.map((internship, index) => (
              <ExperienceCard key={index} data={internship} index={index} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
