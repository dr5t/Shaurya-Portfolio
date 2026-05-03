"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
      whileHover={{ scale: 1.2, filter: "drop-shadow(0 0 8px #7042f8)" }}
      custom={index}
      transition={{ delay: index * animationDelay }}
      className="flex flex-col items-center gap-2 cursor-pointer group"
    >
      {src.startsWith("http") ? (
        <img src={src} width={width} height={height} alt={name} className="transition-all duration-300" />
      ) : (
        <Image src={`/skills/${src}`} width={width} height={height} alt={name} className="transition-all duration-300" />
      )}
      <span className="text-gray-300 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -bottom-6 whitespace-nowrap bg-[#030014] px-2 py-1 rounded border border-[#7042f88b] z-[50]">
        {name}
      </span>
    </motion.div>
  );
};
