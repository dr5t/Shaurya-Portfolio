"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const Terminal = () => {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const strings = [
    "visitor@shaurya:~$ whoami\n\n> Shaurya Tiwari.\n> Full Stack Developer focused on building scalable web applications\n> using modern technologies.",
    "visitor@shaurya:~$ cat skills.txt\n\n[Frontend] React.js, Next.js, Tailwind CSS\n[Backend] Node.js, Express.js, REST APIs\n[Database] MongoDB, MySQL\n[Tools] Git, GitHub, Postman",
    "visitor@shaurya:~$ ls ./projects\n\n- IT - UTSAV 4.0\n- VaultX\n- Bed Management System\n- AgileSpace",
    "visitor@shaurya:~$ ./show_experience.sh\n\n* EduChain Hackathon (NIT Jamshedpur)\n* Google Lakecity Hackathon (Udaipur)\n* Mockup:Design Hackathon (IIT Roorkee)"
  ];

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentString = strings[phase];

    if (isDeleting) {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, 15); // Fast delete speed
      } else {
        setIsDeleting(false);
        setPhase((prev) => (prev + 1) % strings.length);
      }
    } else {
      if (text.length < currentString.length) {
        timeout = setTimeout(() => {
          setText(currentString.slice(0, text.length + 1));
        }, 40); // Type speed
      } else {
        // Pause before deleting
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 3000); // Wait 3 seconds on screen
      }
    }
    
    return () => clearTimeout(timeout);
  }, [text, isDeleting, phase, strings]);

  return (
    <section id="terminal" className="flex flex-col items-center justify-center py-20 w-full relative z-[20]">
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        Interactive Terminal
      </h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[800px] px-4 md:px-0"
      >
        {/* Fixed height added here to prevent collapsing */}
        <div className="moving-border-container rounded-xl overflow-hidden w-full h-[350px]">
          <div className="moving-border-gradient opacity-40" />
          <div className="moving-border-content bg-[#030014]/95 backdrop-blur-xl w-full h-full flex flex-col rounded-xl border border-white/10 shadow-2xl">
            
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-[#0f0b29] border-b border-white/10 shrink-0">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_5px_rgba(234,179,8,0.5)]" />
                <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
              </div>
              <div className="mx-auto text-gray-400 text-xs font-semibold tracking-widest">
                shaurya@macbook ~ bash
              </div>
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-6 overflow-y-auto scrollbar-hidden">
              <pre className="whitespace-pre-wrap font-mono text-[15px] md:text-base text-green-500 leading-relaxed shadow-[0_0_10px_rgba(34,197,94,0.1)]">
                {text}
                <span className="animate-pulse bg-green-500 text-green-500 w-2.5 h-5 inline-block align-middle ml-1">|</span>
              </pre>
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};
