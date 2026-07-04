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
let globalAudioCtx: AudioContext | null = null;
const initAudio = () => {
  if (typeof window === 'undefined') return null;
  if (!globalAudioCtx) {
    globalAudioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (globalAudioCtx.state === 'suspended') {
    globalAudioCtx.resume();
  }
  return globalAudioCtx;
};

const playEngineRev = () => {
  try {
    const ctx = initAudio();
    if (!ctx) return;
    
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
    const ctx = initAudio();
    if (!ctx) return;
    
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

  const [isAutoTouring, setIsAutoTouring] = useState(false);

  // Auto Tour Logic
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isAutoTouring && !isMoving) {
      if (currentStopIndex >= coords.length - 1) {
        setIsAutoTouring(false);
      } else {
        timeout = setTimeout(() => {
          handleNextStop();
        }, 5000);
      }
    }
    return () => clearTimeout(timeout);
  }, [isAutoTouring, isMoving, currentStopIndex, coords.length]);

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

  const handleRestart = () => {
    if (coords.length > 0) {
      setCurrentStopIndex(-1);
      setCarPos({
        x: coords[0].x,
        y: coords[0].y - 200,
        rotation: 180
      });
      setIsAutoTouring(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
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
        
        {currentStopIndex >= coords.length - 1 && coords.length > 0 ? (
          <button 
            onClick={handleRestart}
            className="px-8 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all flex items-center gap-2 backdrop-blur-md bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.8)] border border-white/20 cursor-pointer"
          >
            Restart Tour
          </button>
        ) : (
          <div className="flex gap-4">
            <button 
              onClick={handleNextStop}
              disabled={isMoving || isAutoTouring}
              className={`px-6 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all flex items-center gap-2 backdrop-blur-md ${
                isMoving || isAutoTouring
                ? "bg-gray-800 text-gray-500 border border-gray-600 cursor-not-allowed" 
                : "bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.8)] border border-white/20 cursor-pointer"
              }`}
            >
              Next Stop
            </button>
            
            <button 
              onClick={() => {
                setIsAutoTouring(!isAutoTouring);
                if (!isAutoTouring && !isMoving && currentStopIndex < coords.length - 1) {
                  handleNextStop();
                }
              }}
              className={`px-6 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all flex items-center gap-2 backdrop-blur-md ${
                isAutoTouring
                  ? "bg-gradient-to-r from-red-500 to-pink-600 text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(239,68,68,0.8)] border border-white/20 cursor-pointer animate-pulse"
                  : "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.8)] border border-white/20 cursor-pointer"
              }`}
            >
              {isAutoTouring ? "Stop Auto" : "Auto Tour"}
            </button>
          </div>
        )}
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
              x: carPos.x - 73, // Shifted slightly left to perfectly straddle the crack
              y: carPos.y - 60, // Center the 120px height container
              rotate: carPos.rotation
            }}
            transition={{
              x: { duration: 1.5, ease: "easeInOut" },
              y: { duration: 1.5, ease: "easeInOut" },
              rotate: { duration: 0.5 }
            }}
            style={{ originX: 0.5, originY: 0.5 }}
          >
            {/* Highly Realistic Generated 3D Formula 1 Car */}
            <div className="w-[120px] h-[120px] relative pointer-events-none drop-shadow-[0_0_20px_rgba(6,182,212,0.8)]">
              <Image 
                src="/formula.png-removebg-preview.png" 
                alt="Formula 1 Car" 
                fill 
                className="object-contain"
                priority
              />
            </div>
            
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
            const isActive = currentStopIndex === stopIndex && !isMoving;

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
                        <img src={item.icon} alt={item.title} width="30" height="30" className="object-contain" />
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
