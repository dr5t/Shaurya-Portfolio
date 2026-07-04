"use client";

import React from "react";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/lib/motion";
import Image from "next/image";
import { AboutMeGenie } from "./AboutMeGenie";

const HeroContent = () => {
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

        <motion.div variants={slideInFromLeft(1)}>
          <AboutMeGenie />
        </motion.div>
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
    </motion.div>
  );
};

export default HeroContent;
