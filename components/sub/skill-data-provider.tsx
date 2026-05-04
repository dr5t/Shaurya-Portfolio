"use client";

import { motion, AnimatePresence } from "framer-motion";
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
  const [isHovered, setIsHovered] = React.useState(false);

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
        whileHover: { duration: 0.2 }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.5, y: -20, zIndex: 50 }}
      className="relative flex items-center justify-center cursor-pointer"
    >
      <Image 
        src={`/skills/${src}`} 
        width={width} 
        height={height} 
        alt={name} 
        className="drop-shadow-[0_0_15px_rgba(112,66,248,0.4)] hover:drop-shadow-[0_0_25px_rgba(112,66,248,0.7)] transition-all duration-300"
      />
      
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -width/2 - 40, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute z-[100] px-4 py-2 rounded-xl bg-[#030014]/98 border border-[#7042f8] backdrop-blur-xl shadow-[0_0_30px_rgba(112,66,248,0.6)] whitespace-nowrap pointer-events-none"
          >
            <span className="text-[14px] text-white font-black tracking-widest uppercase">
              {name}
            </span>
            {/* Tooltip Arrow */}
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#030014] border-r border-b border-[#7042f8] rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
