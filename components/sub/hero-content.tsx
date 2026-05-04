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
  const [isOpen, setIsOpen] = React.useState(false);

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
            className="flex flex-col gap-6 mt-6 text-6xl font-bold text-white max-w-[600px] w-auto h-auto"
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
            className="text-lg text-gray-400 my-5 max-w-[600px]"
          >
            I&apos;m a Full Stack Software Developer with experience in Website,
            Mobile, and Software development. Check out my projects and skills.
          </motion.p>

          <motion.button
            onClick={() => setIsOpen(true)}
            variants={slideInFromLeft(1)}
            className="py-2 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px] px-6"
          >
            Learn more
          </motion.button>
        </div>

        <motion.div
          variants={slideInFromRight(0.8)}
          className="w-full h-full flex justify-center items-center"
        >
          <Image
            src="/hero-bg.svg"
            alt="work icons"
            height={650}
            width={650}
            draggable={false}
            className="select-none"
          />
        </motion.div>
      </motion.div>

      {/* Slide Up Overlay */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: isOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-[100] flex items-end justify-center pointer-events-none"
      >
        <div 
          className={`w-full h-[85vh] bg-[#030014]/90 backdrop-blur-2xl border-t border-[#7042f840] rounded-t-[40px] pointer-events-auto p-10 overflow-y-auto scrollbar-hidden shadow-[0_-20px_50px_rgba(112,66,248,0.2)]`}
        >
          <div className="max-w-[1000px] mx-auto flex flex-col gap-10">
            {/* Header */}
            <div className="flex justify-between items-center border-b border-[#7042f830] pb-6">
              <div>
                <h2 className="text-4xl font-bold text-white mb-2">About Shaurya Tiwari</h2>
                <p className="text-purple-400 font-medium">Software Engineer & Creative Problem Solver</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-3 rounded-full bg-[#7042f820] text-white hover:bg-[#7042f840] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-white">
              <div className="flex flex-col gap-6">
                <h3 className="text-2xl font-semibold bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-transparent">Professional Journey</h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  I am a results-driven Full Stack Developer with a deep passion for crafting high-performance digital experiences. 
                  My expertise spans across the entire development lifecycle, from conceptualizing intuitive user interfaces 
                  to architecting robust backend infrastructures.
                </p>
                <p className="text-gray-300 leading-relaxed text-lg">
                  With a solid foundation in modern frameworks like Next.js, React, and Node.js, I specialize in building 
                  applications that are not only visually stunning but also highly functional and scalable.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="Welcome-box p-6 flex flex-col gap-2 border border-[#7042f830] bg-[#7042f805]">
                  <span className="text-3xl font-bold text-purple-500">3+</span>
                  <span className="text-gray-400 text-sm">Years Experience</span>
                </div>
                <div className="Welcome-box p-6 flex flex-col gap-2 border border-[#7042f830] bg-[#7042f805]">
                  <span className="text-3xl font-bold text-cyan-500">20+</span>
                  <span className="text-gray-400 text-sm">Projects Built</span>
                </div>
                <div className="Welcome-box p-6 flex flex-col gap-2 border border-[#7042f830] bg-[#7042f805]">
                  <span className="text-3xl font-bold text-purple-500">50+</span>
                  <span className="text-gray-400 text-sm">Tech Skills</span>
                </div>
                <div className="Welcome-box p-6 flex flex-col gap-2 border border-[#7042f830] bg-[#7042f805]">
                  <span className="text-3xl font-bold text-cyan-500">100%</span>
                  <span className="text-gray-400 text-sm">Client Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Footer Details */}
            <div className="flex flex-wrap gap-4 mt-4">
               <span className="px-4 py-2 rounded-full bg-[#7042f820] border border-[#7042f850] text-[13px] text-white">Full Stack Web</span>
               <span className="px-4 py-2 rounded-full bg-[#7042f820] border border-[#7042f850] text-[13px] text-white">Mobile Development</span>
               <span className="px-4 py-2 rounded-full bg-[#7042f820] border border-[#7042f850] text-[13px] text-white">UI/UX Design</span>
               <span className="px-4 py-2 rounded-full bg-[#7042f820] border border-[#7042f850] text-[13px] text-white">Cloud Architecture</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Backdrop blur when open */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm pointer-events-auto"
        />
      )}
    </>
  );
};
