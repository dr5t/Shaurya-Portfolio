"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  width: number;
  height: number;
  index: number;
};

export const SkillDataProvider = ({
  src,
  name,
  width,
  height,
  index,
}: SkillDataProviderProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const animationDelay = 0.1;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ 
        delay: index * animationDelay,
      }}
      whileHover={{ scale: 1.5, y: -25, zIndex: 50 }}
      className="relative group flex items-center justify-center cursor-pointer pointer-events-auto"
    >
      <Image 
        src={`/skills/${src}`} 
        width={width} 
        height={height} 
        alt={name} 
        className="drop-shadow-[0_0_15px_rgba(112,66,248,0.4)] group-hover:drop-shadow-[0_0_25px_rgba(112,66,248,0.8)] transition-all duration-300"
      />
      
      <div
        className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none scale-50 group-hover:scale-100"
      >
        <div className="px-4 py-2 rounded-xl bg-[#030014]/98 border border-[#7042f8] backdrop-blur-xl shadow-[0_0_30px_rgba(112,66,248,0.6)] whitespace-nowrap">
          <span className="text-[14px] text-white font-black tracking-widest uppercase">
            {name}
          </span>
          {/* Tooltip Arrow */}
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#030014] border-r border-b border-[#7042f8] rotate-45" />
        </div>
      </div>
    </motion.div>
  );
};
