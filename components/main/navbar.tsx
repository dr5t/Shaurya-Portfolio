'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { LINKS, NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string>(NAV_LINKS[0].title);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-50 px-10">
      
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">
        
        <Link
          href="#about-me"
          className="flex items-center"
        >
          <Image
            src="/logo.png"
            alt="Logo"
            width={70}
            height={70}
            draggable={false}
            className="cursor-pointer"
          />
          <div className="hidden md:flex md:selffont-bold ml-[10px] text-gray-300">Shaurya Tiwari</div>
        </Link>

        
        <div className="hidden md:flex w-[500px] h-full flex-row items-center justify-between md:mr-20">
          <div className="relative w-full rounded-full flex items-center justify-center gap-6 px-[20px] py-[6px] text-gray-200 bg-[#030014]/30 backdrop-blur-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.37)]">
            {/* The animated border mask */}
            <div 
              className="absolute inset-0 rounded-full pointer-events-none p-[2px] overflow-hidden"
              style={{
                WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            >
              <div className="moving-border-gradient navbar-special-gradient absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>

            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.title;
              return (
                <Link
                  key={link.title}
                  href={link.link}
                  onClick={() => setActiveLink(link.title)}
                  className="relative cursor-pointer transition-colors duration-300 text-sm font-medium z-10 px-4 py-2 rounded-full"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white/20 rounded-full z-[-1] shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className={isActive ? "text-white font-semibold drop-shadow-md" : "text-gray-300 hover:text-white transition-colors"}>
                    {link.title}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        
        <div className="hidden md:flex flex-row gap-5">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              key={name}
            >
              <Icon className="h-6 w-6 text-white" />
            </Link>
          ))}
        </div>

        
        <button
          className="md:hidden text-white focus:outline-none text-4xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014] p-5 flex flex-col items-center text-gray-300 md:hidden">
          
          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}

          </div>

          
          <div className="flex justify-center gap-6 mt-6">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
              >
                <Icon className="h-8 w-8 text-white" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};