"use client";

import React, { useRef, useState, useEffect, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { AMBASSADOR_ROLES, INTERNSHIPS } from "@/constants";

const STOPS = [
  ...AMBASSADOR_ROLES.map(r => ({ ...r, type: "role", category: "Community Leadership" })),
  ...INTERNSHIPS.map(i => ({ ...i, type: "internship", category: "Professional Internships" }))
];

const TIMELINE_DATA: any[] = [];
let currentCategory = "";
STOPS.forEach(stop => {
  if (stop.category !== currentCategory) {
    TIMELINE_DATA.push({ isHeader: true, title: stop.category, isStop: false });
    currentCategory = stop.category;
  }
  TIMELINE_DATA.push({ ...stop, isStop: true });
});

// Real index in the STOPS array for the items that are actually stops
const getStopIndex = (indexInTimeline: number) => {
  return TIMELINE_DATA.slice(0, indexInTimeline).filter(item => item.isStop).length;
};

// --- WEB AUDIO API FOR SOUNDS ---
const playEngineRev = () => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    // Low rumble sweeping up like an accelerating F1 engine
    osc.frequency.setValueAtTime(80, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 1.5);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.2);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
    
    osc.start();
    osc.stop(ctx.currentTime + 1.5);
  } catch (e) { console.error("Audio error", e); }
};

const playBrakeSqueal = () => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    // High pitch sweeping down sharply for brakes
    osc.frequency.setValueAtTime(1500, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.5);
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.1);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) { console.error("Audio error", e); }
};

export default function ExplorePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [coords, setCoords] = useState<{x: number, y: number}[]>([]);
  const [currentStopIndex, setCurrentStopIndex] = useState(-1); // -1 is the start line
  const [isMoving, setIsMoving] = useState(false);
  const [carPos, setCarPos] = useState({ x: 0, y: 0, rotation: 180 });

  // Gather coordinates of every bus stop pole
  useEffect(() => {
    const updateCoords = () => {
      if (!containerRef.current) return;
      const containerRect = containerRef.current.getBoundingClientRect();
      
      const newCoords = stopRefs.current
        .filter(Boolean)
        .map(ref => {
           const rect = ref!.getBoundingClientRect();
           return {
             x: (rect.left - containerRect.left) + rect.width / 2,
             y: (rect.top - containerRect.top) + rect.height / 2
           };
        });
      
      setCoords(newCoords);
      
      // Initialize car at start line (above the first stop)
      if (currentStopIndex === -1 && newCoords.length > 0) {
        setCarPos({
          x: newCoords[0].x,
          y: newCoords[0].y - 200, // 200px above first stop
          rotation: 180 // pointing down
        });
      }
    };
    
    // Small delay to ensure DOM is fully rendered
    setTimeout(updateCoords, 100);
    window.addEventListener('resize', updateCoords);
    return () => window.removeEventListener('resize', updateCoords);
  }, []);

  // Generate the snake road SVG path perfectly through the coordinates
  const roadPath = coords.length > 0 ? coords.reduce((acc, curr, i) => {
    if (i === 0) return `M ${curr.x} ${curr.y - 200} L ${curr.x} ${curr.y}`;
    const prev = coords[i-1];
    const midY = (prev.y + curr.y) / 2;
    return `${acc} C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }, "") : "";

  const handleNextStop = () => {
    if (isMoving || currentStopIndex >= coords.length - 1 || coords.length === 0) return;
    
    setIsMoving(true);
    playEngineRev();
    
    const targetIndex = currentStopIndex + 1;
    const target = coords[targetIndex];
    const current = currentStopIndex === -1 ? { x: coords[0].x, y: coords[0].y - 200 } : coords[currentStopIndex];
    
    // Calculate rotation angle facing target
    const dx = target.x - current.x;
    const dy = target.y - current.y;
    // We add 90 because our SVG car is natively pointing UP, we need it to point DOWN so +90 or -90 based on orientation
    // Wait, if car points up (0 deg), then down is 180 deg.
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;

    setCarPos({ x: target.x, y: target.y, rotation: angle });
    
    // Wait for driving animation to finish
    setTimeout(() => {
      playBrakeSqueal();
      setCurrentStopIndex(targetIndex);
      // Face downwards again after parking
      setCarPos(prev => ({ ...prev, rotation: 180 }));
      setIsMoving(false);
      
      // Auto-scroll the page so the car stays somewhat centered
      window.scrollTo({
        top: containerRef.current!.offsetTop + target.y - window.innerHeight / 2,
        behavior: "smooth"
      });
    }, 1500); // 1.5 seconds travel time
  };

  return (
    <main className="min-h-screen w-full bg-[#030014] relative overflow-hidden py-10">
      
      {/* HUD Navigation */}
      <div className="fixed top-24 left-6 z-[100]">
        <Link 
          href="/#experience" 
          className="inline-flex items-center gap-2 text-white hover:text-cyan-400 transition-colors py-3 px-6 rounded-full bg-[#030014]/80 hover:bg-white/10 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-md font-bold"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
          </svg>
          Back
        </Link>
      </div>

      <div className="fixed bottom-10 right-6 z-[100] flex flex-col items-end gap-4">
        <p className="text-cyan-400 font-bold bg-[#030014]/80 px-4 py-2 rounded-full border border-cyan-400/30 backdrop-blur-md">
          Stop {Math.max(0, currentStopIndex + 1)} of {STOPS.length}
        </p>
        <button 
          onClick={handleNextStop}
          disabled={isMoving || currentStopIndex >= coords.length - 1}
          className={`px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all flex items-center gap-3 backdrop-blur-md ${
            isMoving || currentStopIndex >= coords.length - 1 
            ? "bg-gray-800 text-gray-500 border border-gray-600 cursor-not-allowed" 
            : "bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.8)] border border-white/20 cursor-pointer"
          }`}
        >
          {isMoving ? "Driving..." : currentStopIndex >= coords.length - 1 ? "End of Journey" : "Next Stop 🏁"}
        </button>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto px-6 relative mt-32" ref={containerRef}>
        
        {/* Dynamic Snake Road SVG */}
        {coords.length > 0 && (
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ minHeight: "2000px" }}>
            <path d={roadPath} stroke="#1f2937" strokeWidth="30" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={roadPath} stroke="rgba(6, 182, 212, 0.3)" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={roadPath} stroke="#facc15" strokeWidth="4" strokeDasharray="15 15" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {/* The Formula 1 Car */}
        {coords.length > 0 && (
          <motion.div
            className="absolute z-50 flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(112,66,248,0.8)]"
            initial={false}
            animate={{
              x: carPos.x - 20, // Center the 40px width car
              y: carPos.y - 40, // Center the 80px height car
              rotate: carPos.rotation
            }}
            transition={{
              x: { duration: 1.5, ease: "easeInOut" },
              y: { duration: 1.5, ease: "easeInOut" },
              rotate: { duration: 0.5 }
            }}
            style={{ originX: 0.5, originY: 0.5 }}
          >
            {/* Highly Detailed Real Top-Down Formula 1 Car SVG */}
            <svg width="50" height="120" viewBox="0 0 100 250" xmlns="http://www.w3.org/2000/svg">
              <g filter="drop-shadow(0px 10px 10px rgba(0,0,0,0.6))">
                {/* Rear Tires */}
                <rect x="5" y="190" width="22" height="45" fill="#111" rx="4" />
                <rect x="73" y="190" width="22" height="45" fill="#111" rx="4" />
                {/* Front Tires */}
                <rect x="8" y="35" width="20" height="40" fill="#111" rx="4" />
                <rect x="72" y="35" width="20" height="40" fill="#111" rx="4" />
                
                {/* Floor / Diffuser */}
                <path d="M 20 180 L 80 180 L 85 220 L 15 220 Z" fill="#1a1a1a" />
                
                {/* Rear Wing */}
                <path d="M 10 215 L 90 215 L 90 235 L 10 235 Z" fill="#0f0f0f" />
                <path d="M 15 210 L 85 210 L 85 240 L 15 240 Z" fill="#06b6d4" />
                <path d="M 35 200 L 65 200 L 65 240 L 35 240 Z" fill="#000" />

                {/* Main Chassis / Sidepods */}
                <path d="M 45 15 C 45 15, 50 5, 55 15 L 60 70 C 80 80, 85 100, 80 160 L 70 190 L 30 190 L 20 160 C 15 100, 20 80, 40 70 Z" fill="url(#f1-body)" />
                
                {/* Engine Cover (Shark Fin) */}
                <path d="M 47 130 L 53 130 L 51 210 L 49 210 Z" fill="#fff" />
                
                {/* Sidepod intakes */}
                <path d="M 20 85 L 35 85 L 35 75 Z" fill="#000" />
                <path d="M 80 85 L 65 85 L 65 75 Z" fill="#000" />

                {/* Nose / Front Wing assembly */}
                <path d="M 47 15 L 53 15 L 56 30 L 44 30 Z" fill="#fff" />
                <path d="M 10 15 L 90 15 L 85 30 L 15 30 Z" fill="#1a1a1a" />
                <path d="M 15 10 L 85 10 L 85 25 L 15 25 Z" fill="#06b6d4" />
                <path d="M 35 5 L 65 5 L 60 30 L 40 30 Z" fill="#a855f7" />
                
                {/* Cockpit & Driver */}
                <path d="M 40 100 L 60 100 L 55 140 L 45 140 Z" fill="#000" />
                <circle cx="50" cy="115" r="8" fill="#eab308" /> {/* Driver Helmet */}
                
                {/* Halo */}
                <path d="M 45 105 C 45 95, 55 95, 55 105 L 60 120 L 57 120 L 53 105 C 53 100, 47 100, 47 105 L 43 120 L 40 120 Z" fill="#1a1a1a" />
              </g>
              <defs>
                <linearGradient id="f1-body" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Exhaust Flame when moving */}
            <AnimatePresence>
              {isMoving && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: [1, 1.2, 1] }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ repeat: Infinity, duration: 0.1 }}
                  className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-4 h-8 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full blur-[2px]"
                />
              )}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="flex flex-col gap-24 pt-10 pb-96 relative z-10">
          {TIMELINE_DATA.map((item, index) => {
            if (item.isHeader) {
              return (
                <div key={index} className="w-full flex justify-center py-10">
                  <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center drop-shadow-[0_0_15px_rgba(112,66,248,0.5)] bg-[#030014]/80 backdrop-blur-md px-8 py-4 rounded-full border border-purple-500/20">
                    {item.title}
                  </h2>
                </div>
              );
            }

            const stopIndex = getStopIndex(index);
            const isLeft = stopIndex % 2 === 0;
            const isActive = currentStopIndex === stopIndex;

            return (
              <div 
                key={index} 
                className={`w-full flex ${isLeft ? "justify-start" : "justify-end"} relative h-24`} // Fixed height to not break SVG
              >
                {/* The Physical Bus Stop Position (Reference point) */}
                <div 
                  ref={(el) => { stopRefs.current[stopIndex] = el }}
                  className={`absolute top-0 ${isLeft ? "left-1/4" : "right-1/4"} w-10 h-10 -translate-x-1/2 flex items-center justify-center z-10`}
                >
                  <div className="w-2 h-20 bg-gradient-to-b from-gray-400 to-gray-700 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.8)]" />
                </div>

                {/* The Expandable Card positioned near the stop */}
                <motion.div 
                  className={`absolute top-0 ${isLeft ? "left-[30%]" : "right-[30%]"} z-20`}
                  animate={{ 
                    width: isActive ? 400 : 80,
                    height: isActive ? "auto" : 80,
                    zIndex: isActive ? 40 : 20
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <div className={`w-full bg-[#030014]/90 backdrop-blur-xl rounded-[20px] overflow-hidden border transition-colors duration-500 shadow-[0_0_20px_rgba(0,0,0,0.5)] ${
                    isActive ? "border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.4)]" : "border-white/10"
                  }`}>
                    
                    {/* Header (Always Visible) */}
                    <div className="flex items-center gap-4 p-4">
                      <div className="w-12 h-12 rounded-full bg-white/10 p-2 shrink-0 flex items-center justify-center border border-cyan-400/30">
                        <Image src={item.icon} alt={item.title} width={30} height={30} className="object-contain" />
                      </div>
                      <div className="whitespace-nowrap overflow-hidden opacity-0" style={{ opacity: isActive ? 1 : 0, transition: "opacity 0.3s 0.2s" }}>
                        <h3 className="text-lg font-bold text-white truncate w-[280px]">{item.title}</h3>
                        <p className="text-cyan-400 font-bold text-xs uppercase">{item.company}</p>
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="px-6 pb-6 overflow-hidden"
                        >
                          <div className="border-t border-white/10 pt-4 mt-2">
                            <p className="text-gray-300 text-sm leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
