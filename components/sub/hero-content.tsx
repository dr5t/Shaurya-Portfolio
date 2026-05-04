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

      {/* Genie Effect Overlay */}
      <div className={`fixed inset-0 z-[100] flex items-center justify-center pointer-events-none`}>
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 200, x: -200 }}
          animate={{ 
            scale: isOpen ? 1 : 0, 
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : 200,
            x: isOpen ? 0 : -200,
          }}
          transition={{ 
            type: "spring", 
            damping: 20, 
            stiffness: 150,
            duration: 0.6
          }}
          className="w-[90%] max-w-[600px] h-auto bg-[#030014]/95 backdrop-blur-3xl border border-[#7042f860] rounded-[30px] pointer-events-auto p-8 shadow-[0_0_50px_rgba(112,66,248,0.4)] relative"
        >
          {/* Close Button */}
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-[#7042f820] text-white hover:bg-[#7042f840] transition-colors z-[101]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="border-b border-[#7042f830] pb-4">
              <h2 className="text-3xl font-bold text-white mb-1">About Me</h2>
              <p className="text-purple-400 text-sm font-medium">Shaurya Tiwari • Software Engineer</p>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-4 text-white">
              <p className="text-gray-300 leading-relaxed">
                I specialize in building high-performance applications using **Next.js**, **React**, and **Cloud Technologies**. 
                My focus is on creating seamless user experiences with robust backend systems.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="moving-border-container rounded-2xl">
                  <div className="moving-border-gradient"></div>
                  <div className="moving-border-content rounded-2xl p-4 flex flex-col items-center">
                    <span className="text-2xl font-bold text-purple-500">3+</span>
                    <span className="text-gray-400 text-xs">Years Exp.</span>
                  </div>
                </div>
                <div className="moving-border-container rounded-2xl">
                  <div className="moving-border-gradient"></div>
                  <div className="moving-border-content rounded-2xl p-4 flex flex-col items-center">
                    <span className="text-2xl font-bold text-cyan-500">20+</span>
                    <span className="text-gray-400 text-xs">Projects</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-4">
                {[
                  "Full Stack Web",
                  "Mobile Development",
                  "UI/UX Design",
                  "Cloud Architecture",
                ].map((tag) => (
                  <div key={tag} className="moving-border-container rounded-full">
                    <div className="moving-border-gradient"></div>
                    <div className="moving-border-content rounded-full px-4 py-1">
                      <span className="text-[11px] text-white font-medium whitespace-nowrap">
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

      {/* Backdrop blur when open */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-md pointer-events-auto"
        />
      )}
    </>
  );
};
