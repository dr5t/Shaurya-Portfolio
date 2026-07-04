"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { slideInFromTop } from "@/lib/motion";
import { SOCIALS } from "@/constants";

export const Encryption = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLockClick = () => {
    if (isUnlocked) {
      setIsUnlocked(false);
    } else {
      setShowConfirm(true);
    }
  };

  const handleConfirm = (confirmed: boolean) => {
    if (confirmed) {
      setIsUnlocked(true);
    }
    setShowConfirm(false);
  };

  return (
    <div className="flex flex-col relative items-center justify-center min-h-[450px] py-10 gap-8 w-full z-[30] overflow-hidden">
      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Liquid Background Layer (Semi-transparent overlay) */}
            <div className="absolute inset-0 bg-black/20" />
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="relative w-full max-w-[320px] bg-white/[0.03] backdrop-blur-[40px] border border-white/10 p-6 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center gap-5 overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
              }}
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.05] to-transparent pointer-events-none" />
              <div className="p-3 rounded-full bg-[#7042f810] border border-[#7042f830]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-purple-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              
              <div className="text-center space-y-1">
                <h2 className="text-[15px] font-bold text-white tracking-tight">Privacy Check</h2>
                <p className="cursive text-[14px] text-gray-300 leading-tight">
                  Are you sure to unlock?? <br />
                  <span className="text-purple-400 font-semibold italic">It&apos;s someone&apos;s privacy</span>
                </p>
              </div>

              <div className="flex gap-3 w-full">
                <button 
                  onClick={() => handleConfirm(true)}
                  className="flex-1 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl text-[13px] font-bold hover:brightness-110 transition-all active:scale-95"
                >
                  Yes, Unlock
                </button>
                <button 
                  onClick={() => handleConfirm(false)}
                  className="flex-1 py-2.5 bg-white/5 text-white border border-white/10 rounded-xl text-[13px] font-bold hover:bg-white/10 transition-colors active:scale-95"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="z-[5] w-full text-center">
        <motion.div
          variants={slideInFromTop}
          initial="hidden"
          animate="visible"
          className="text-[40px] font-medium text-center text-gray-200"
        >
          Performance{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            &
          </span>{" "}
          security.
        </motion.div>
      </div>

      <div className="flex flex-col items-center justify-center z-[40] w-auto h-auto pointer-events-auto">
        <div 
          onClick={handleLockClick}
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

      <div className="z-[20] px-[5px]">
        <div className="cursive text-[20px] font-medium text-center text-gray-300">
          {isUnlocked ? "Access your digital identity." : "Secure your data with end-to-end encryption."}
        </div>
      </div>

      <div className="absolute inset-0 z-[5] w-full h-full pointer-events-none opacity-50">
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="false"
          className="w-full h-full object-cover"
        >
          <source src="/videos/encryption-bg.webm" type="video/webm" />
        </video>
      </div>
    </div>
  );
};
