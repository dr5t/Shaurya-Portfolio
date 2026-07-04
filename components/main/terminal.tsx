"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FRONTEND_SKILL, BACKEND_SKILL, PROJECTS, EXPERIENCE } from "@/constants";

type CommandHistory = {
  command: string;
  output: React.ReactNode;
};

export const Terminal = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: "",
      output: (
        <div>
          <p className="text-cyan-400">Welcome to ShauryaOS v1.0.0</p>
          <p className="text-gray-400">Type 'help' to see available commands.</p>
        </div>
      ),
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput("");

    if (!cmd) return;

    let output: React.ReactNode = "";

    switch (cmd) {
      case "help":
        output = (
          <div className="text-gray-300">
            <p>Available commands:</p>
            <ul className="list-disc ml-5 mt-2">
              <li><span className="text-purple-400">whoami</span> - Display information about me</li>
              <li><span className="text-purple-400">skills</span> - List my technical skills</li>
              <li><span className="text-purple-400">projects</span> - View top projects</li>
              <li><span className="text-purple-400">experience</span> - View latest experience</li>
              <li><span className="text-purple-400">clear</span> - Clear the terminal</li>
            </ul>
          </div>
        );
        break;
      case "whoami":
        output = <p className="text-gray-300">Shaurya Tiwari. Full Stack Developer bridging the gap between complex architecture and seamless user interfaces.</p>;
        break;
      case "skills":
        output = (
          <div className="text-gray-300 flex flex-col gap-2">
            <p><span className="text-cyan-400">Frontend:</span> {FRONTEND_SKILL.map(s => s.skill_name).join(", ")}</p>
            <p><span className="text-cyan-400">Backend:</span> {BACKEND_SKILL.map(s => s.skill_name).join(", ")}</p>
          </div>
        );
        break;
      case "projects":
        output = (
          <ul className="list-disc ml-5 text-gray-300">
            {PROJECTS.map(p => <li key={p.title}>{p.title}</li>)}
          </ul>
        );
        break;
      case "experience":
        output = (
          <div className="text-gray-300 flex flex-col gap-2">
            {EXPERIENCE.map(e => <p key={e.title}><span className="text-cyan-400">{e.title}</span> @ {e.company}</p>)}
          </div>
        );
        break;
      case "clear":
        setHistory([]);
        return;
      default:
        output = <p className="text-red-400">Command not found: {cmd}. Type 'help' for available commands.</p>;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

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
        <div className="moving-border-container rounded-xl overflow-hidden w-full">
          <div className="moving-border-gradient opacity-40" />
          <div className="moving-border-content bg-[#030014]/95 backdrop-blur-xl w-full flex flex-col h-[400px] rounded-xl border border-white/10 shadow-2xl font-mono text-sm">
            
            {/* Terminal Header */}
            <div className="flex items-center px-4 py-3 bg-[#0f0b29] border-b border-white/10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto text-gray-400 text-xs font-semibold tracking-widest">
                shaurya@portfolio ~ bash
              </div>
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-4 overflow-y-auto scrollbar-hidden flex flex-col gap-3">
              {history.map((item, i) => (
                <div key={i} className="flex flex-col gap-1">
                  {item.command && (
                    <div className="flex gap-2 text-gray-300">
                      <span className="text-green-400">visitor@shaurya:~$</span>
                      <span>{item.command}</span>
                    </div>
                  )}
                  <div className="pl-2 border-l-2 border-[#7042f850] my-1">
                    {item.output}
                  </div>
                </div>
              ))}
              
              <form onSubmit={handleCommand} className="flex gap-2 mt-2">
                <span className="text-green-400 whitespace-nowrap">visitor@shaurya:~$</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-gray-200 border-none focus:ring-0 p-0 m-0"
                  autoFocus
                  autoComplete="off"
                  spellCheck="false"
                />
              </form>
              <div ref={bottomRef} />
            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
};
