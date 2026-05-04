"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { slideInFromTop } from "@/lib/motion";
import { SOCIALS } from "@/constants";

export const Encryption = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <div className="flex flex-row relative items-center justify-center min-h-screen w-full h-full z-[30]">
      <div className="absolute w-auto h-auto top-0 z-[5]">
        <motion.div
          variants={slideInFromTop}
          className="text-[40px] font-medium text-center text-gray-200"
        >
          Performance{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            &
          </span>{" "}
          security.
        </motion.div>
      </div>

      <div className="flex flex-col items-center justify-center translate-y-[-50px] absolute z-[40] w-auto h-auto pointer-events-auto">
        <div 
          onClick={() => setIsUnlocked(!isUnlocked)}
          className="flex flex-col items-center group cursor-pointer w-auto h-auto transition-transform active:scale-95"
        >
          <Image
            src="/lock-top.png"
            alt="Lock top"
            width={50}
            height={50}
            className={`transition-all duration-500 ${isUnlocked ? "translate-y-[-20px] rotate-[-10deg]" : "translate-y-5 group-hover:translate-y-2"}`}
          />
          <Image
            src="/lock-main.png"
            alt="Lock main"
            width={70}
            height={70}
            className={`z-10 transition-all duration-500 ${isUnlocked ? "drop-shadow-[0_0_30px_rgba(112,66,248,0.8)]" : ""}`}
          />
        </div>

        <div className="moving-border-container px-[1px] py-[1px] z-[20] my-[20px] rounded-full overflow-hidden">
          <div className="moving-border-gradient" />
          <div className="moving-border-content px-[20px] py-[4px] rounded-full bg-[#030014]">
            <h1 className="Welcome-text text-[12px]">{isUnlocked ? "Unlocked" : "Encryption"}</h1>
          </div>
        </div>

        {/* Social Medias Reveal */}
        <AnimatePresence>
          {isUnlocked && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex gap-6 mt-4 p-6 bg-[#030014]/80 backdrop-blur-3xl border border-[#7042f850] rounded-[30px] shadow-[0_0_50px_rgba(112,66,248,0.3)] z-[30]"
            >
              {SOCIALS.map(({ link, name, icon: Icon }) => (
                <Link
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  key={name}
                  className="group flex flex-col items-center gap-2"
                >
                  <div className="p-3 rounded-full bg-[#7042f810] border border-[#7042f830] group-hover:border-[#7042f8] transition-all duration-300">
                    <Icon className="h-7 w-7 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest group-hover:text-white transition-colors">{name}</span>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute z-[20] bottom-[10px] px-[5px]">
        <div className="cursive text-[20px] font-medium text-center text-gray-300">
          {isUnlocked ? "Access your digital identity." : "Secure your data with end-to-end encryption."}
        </div>
      </div>

      <div className="w-full flex items-start justify-center absolute z-[5]">
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="false"
          className="w-full h-auto"
        >
          <source src="/videos/encryption-bg.webm" type="video/webm" />
        </video>
      </div>
    </div>
  );
};
