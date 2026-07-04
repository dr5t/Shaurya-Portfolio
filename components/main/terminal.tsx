"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FRONTEND_SKILL, BACKEND_SKILL, PROJECTS, EXPERIENCE } from "@/constants";

type CommandItem = {
  command: string;
  output: string;
};

export const Terminal = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandItem[]>([
    {
      command: "",
      output: "Welcome to ShauryaOS v1.0.0\nType 'help' to see available commands.",
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentOutput, setCurrentOutput] = useState("");
  const [fullOutput, setFullOutput] = useState("");
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [hasInteracted, setHasInteracted] = useState(false);

  // Scroll to bottom of terminal ONLY when a new command is entered
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [history]);

  // Safely auto-focus input only AFTER the user has interacted, without scrolling the page
  useEffect(() => {
    if (hasInteracted && !isTyping) {
      // Small timeout ensures the input is mounted before focusing
      setTimeout(() => {
        inputRef.current?.focus({ preventScroll: true });
      }, 50);
    }
  }, [isTyping, hasInteracted]);

  const getResponse = (cmd: string): string => {
    switch (cmd) {
      case "help":
        return "Available commands:\n  whoami     - Display information about me\n  skills     - List my technical skills\n  projects   - View top projects\n  experience - View latest experience\n  clear      - Clear the terminal";
      case "whoami":
        return "Shaurya Tiwari.\nFull Stack Developer bridging the gap between complex architecture and seamless user interfaces.";
      case "skills":
        return `Frontend: ${FRONTEND_SKILL.map(s => s.skill_name).join(", ")}\nBackend: ${BACKEND_SKILL.map(s => s.skill_name).join(", ")}`;
      case "projects":
        return PROJECTS.map(p => `> ${p.title}`).join("\n") + "\n\nVisit my GitHub for full project";
      case "experience":
        return EXPERIENCE.map(e => `* ${e.title} @ ${e.company}`).join("\n");
      default:
        return `Command not found: ${cmd}. Type 'help' for available commands.`;
    }
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    setHasInteracted(true);
    const cmd = input.trim().toLowerCase();
    if (!cmd || isTyping) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const responseText = getResponse(cmd);
    setHistory((prev) => [...prev, { command: cmd, output: "" }]);
    setFullOutput(responseText);
    setCurrentOutput("");
    setIsTyping(true);
    setInput("");
  };

  useEffect(() => {
    if (!isTyping) return;

    let timeout: NodeJS.Timeout;
    if (currentOutput.length < fullOutput.length) {
      timeout = setTimeout(() => {
        setCurrentOutput(fullOutput.slice(0, currentOutput.length + 1));
      }, 15); // Typing speed
    } else {
      setIsTyping(false);
      setHistory((prev) => {
        const newHistory = [...prev];
        if (newHistory.length > 0) {
          newHistory[newHistory.length - 1].output = fullOutput;
        }
        return newHistory;
      });
      setCurrentOutput("");
    }
    
    return () => clearTimeout(timeout);
  }, [currentOutput, isTyping, fullOutput]);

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
        onClick={() => {
          setHasInteracted(true);
          inputRef.current?.focus({ preventScroll: true });
        }}
      >
        {/* Steady, professional glassmorphic container without moving borders */}
        <div className="bg-[#0f0b29]/80 backdrop-blur-xl w-full h-[450px] flex flex-col rounded-xl border border-[#7042f850] shadow-[0_0_40px_rgba(112,66,248,0.15)] overflow-hidden">
          
          {/* Terminal Header */}
          <div className="flex items-center px-4 py-3 bg-[#030014] border-b border-[#7042f830] shrink-0">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_5px_rgba(234,179,8,0.5)]" />
              <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
            </div>
            <div className="mx-auto text-gray-400 text-xs font-semibold tracking-widest uppercase">
              visitor@shaurya ~ bash
            </div>
          </div>

          {/* Terminal Body */}
          <div ref={scrollContainerRef} className="flex-1 p-6 overflow-y-auto scrollbar-hidden font-mono text-sm md:text-[15px] flex flex-col gap-4">
            
            {history.map((item, i) => {
              const isLast = i === history.length - 1;
              const textToShow = (isLast && isTyping) ? currentOutput : item.output;
              
              return (
                <div key={i} className="flex flex-col gap-2">
                  {item.command !== "" && (
                    <div className="flex gap-2 text-gray-300">
                      <span className="text-green-400 font-bold shrink-0">visitor@shaurya:~$</span>
                      <span>{item.command}</span>
                    </div>
                  )}
                  {textToShow && (
                    <div className="pl-4 border-l-2 border-[#7042f850] py-1">
                      <pre className="whitespace-pre-wrap font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-medium">
                        {textToShow}
                        {isLast && isTyping && (
                          <span className="animate-pulse bg-cyan-400 w-2 h-4 inline-block align-middle ml-1 rounded-sm" />
                        )}
                      </pre>
                    </div>
                  )}
                </div>
              );
            })}
            
            {/* Input Line */}
            {!isTyping && (
              <form onSubmit={handleCommand} className="flex gap-2 items-center mt-2 pb-4">
                <span className="text-green-400 font-bold shrink-0">visitor@shaurya:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-gray-200 border-none focus:ring-0 p-0 m-0 caret-cyan-400"
                  autoComplete="off"
                  spellCheck="false"
                  disabled={isTyping}
                />
              </form>
            )}
            
          </div>

        </div>
      </motion.div>
    </section>
  );
};
