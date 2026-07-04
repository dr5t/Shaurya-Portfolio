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

// --- AUDIO API FOR SOUNDS ---
let carAudio: HTMLAudioElement | null = null;

const initCarAudio = () => {
  if (typeof window !== 'undefined' && !carAudio) {
    carAudio = new Audio('/wings_of_freedom-f1-racing-car-sound-430459.mp3');
    carAudio.loop = true; // loop while driving
  }
};

const playEngineRev = () => {
  try {
    initCarAudio();
    if (carAudio) {
      carAudio.currentTime = 0; // restart sound from beginning
      carAudio.play().catch(e => console.error("Audio play error", e));
    }
  } catch (e) { console.error("Audio error", e); }
};

const playBrakeSqueal = () => {
  try {
    if (carAudio) {
      carAudio.pause();
      carAudio.currentTime = 0; // reset for next time
    }
  } catch (e) { console.error("Audio pause error", e); }
};

export default function ExplorePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [coords, setCoords] = useState<{x: number, y: number}[]>([]);
  const [currentStopIndex, setCurrentStopIndex] = useState(-1); // -1 is the start line
  const [isMoving, setIsMoving] = useState(false);
  const [isBraking, setIsBraking] = useState(false);
  const [carPos, setCarPos] = useState({ x: 0, y: 0, rotation: 180 });

  const [isAutoTouring, setIsAutoTouring] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(3);

  // Racing Start Sequence Logic
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      const t = setTimeout(() => setCountdown(null), 1000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCountdown(prev => prev! - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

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

  const roadPath = coords.length > 0 ? coords.reduce((acc, curr, i) => {
    if (i === 0) return `M ${curr.x} ${curr.y - 200} L ${curr.x} ${curr.y}`;
    const prev = coords[i-1];
    const dy = curr.y - prev.y;
    // Shallower control points for a gentler, more "diagonal" sweeping S-curve
    const ctrl1Y = prev.y + dy * 0.25;
    const ctrl2Y = curr.y - dy * 0.25;
    return `${acc} C ${prev.x} ${ctrl1Y}, ${curr.x} ${ctrl2Y}, ${curr.x} ${curr.y}`;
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
      setIsBraking(true);
      setTimeout(() => setIsBraking(false), 800);
      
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
        {/* Racing Dashboard */}
        <div className="flex items-center gap-4 bg-[#030014]/90 p-3 px-6 rounded-2xl border border-gray-800 shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Progress</span>
            <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              {Math.max(0, currentStopIndex + 1)}<span className="text-lg text-gray-600">/{STOPS.length}</span>
            </span>
          </div>
          <div className="h-12 w-[1px] bg-gray-800 mx-2" />
          <div className="flex flex-col items-center w-[80px]">
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Speed</span>
            <span className={`text-3xl font-black ${isMoving ? "text-red-500 animate-pulse" : "text-gray-600"}`}>
              {isMoving ? "280" : "0"}<span className="text-sm text-gray-700 ml-1">km/h</span>
            </span>
          </div>
        </div>
        
        {currentStopIndex >= coords.length - 1 && coords.length > 0 ? (
          <button 
            onClick={handleRestart}
            className="px-8 py-4 rounded-xl font-black text-xl italic tracking-wider uppercase transition-all flex items-center gap-2 bg-emerald-600 text-white hover:bg-emerald-500 border-b-4 border-emerald-900 active:border-b-0 active:translate-y-1 hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] cursor-pointer"
          >
            Restart Race
          </button>
        ) : (
          <div className="flex gap-4">
            <button 
              onClick={handleNextStop}
              disabled={isMoving || isAutoTouring || countdown !== null}
              className={`relative overflow-hidden px-10 py-4 rounded-xl font-black text-2xl italic tracking-wider uppercase transition-all flex items-center justify-center gap-2 backdrop-blur-md ${
                isMoving || isAutoTouring || countdown !== null
                ? "bg-gray-900 text-gray-700 border-b-4 border-gray-950 cursor-not-allowed translate-y-1" 
                : "bg-red-600 text-white hover:bg-red-500 border-b-4 border-red-900 active:border-b-0 active:translate-y-1 hover:shadow-[0_0_40px_rgba(220,38,38,0.6)] cursor-pointer"
              }`}
            >
              Accelerate
            </button>
            
            <button 
              onClick={() => {
                if (countdown !== null) return;
                setIsAutoTouring(!isAutoTouring);
                if (!isAutoTouring && !isMoving && currentStopIndex < coords.length - 1) {
                  handleNextStop();
                }
              }}
              disabled={countdown !== null}
              className={`relative overflow-hidden w-[160px] py-4 rounded-xl font-bold text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-2 backdrop-blur-md ${
                countdown !== null 
                  ? "bg-gray-900 text-gray-700 border-b-4 border-gray-950 cursor-not-allowed translate-y-1"
                  : isAutoTouring
                  ? "bg-purple-600 text-white border-b-4 border-purple-900 shadow-[0_0_40px_rgba(147,51,234,0.8)] animate-pulse"
                  : "bg-gray-800 text-gray-400 border-b-4 border-gray-950 hover:bg-gray-700 cursor-pointer active:border-b-0 active:translate-y-1"
              }`}
            >
              {isAutoTouring ? "Autopilot ON" : "Autopilot"}
            </button>
          </div>
        )}
      </div>

      {/* Main Container with Camera Shake during movement */}
      <motion.div 
        className="max-w-4xl mx-auto px-6 relative mt-32" 
        ref={containerRef}
        animate={isMoving ? { x: [-2, 2, -2, 2, 0], y: [-1, 1, -2, 2, 0] } : {}}
        transition={{ repeat: isMoving ? Infinity : 0, duration: 0.1 }}
      >
        
        {/* Dynamic Snake Road SVG */}
        {coords.length > 0 && (
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ minHeight: "2000px" }}>
            <path d={roadPath} stroke="#1f2937" strokeWidth="60" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={roadPath} stroke="rgba(6, 182, 212, 0.3)" strokeWidth="68" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={roadPath} stroke="#facc15" strokeWidth="6" strokeDasharray="25 25" fill="none" strokeLinecap="round" strokeLinejoin="round" />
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
              
              {/* Flame exhaust */}
              {isMoving && (
                <motion.div 
                  className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-4 h-8 bg-gradient-to-t from-orange-500 via-yellow-400 to-transparent rounded-full blur-[2px]"
                  animate={{ height: [20, 35, 20], opacity: [0.8, 1, 0.8] }}
                  transition={{ repeat: Infinity, duration: 0.1 }}
                />
              )}

              {/* Braking Sparks */}
              {isBraking && (
                <div className="absolute top-[20px] left-1/2 -translate-x-1/2 flex gap-10 w-[80px] justify-between">
                   <motion.div 
                     className="w-4 h-8 bg-yellow-300 rounded-full blur-[1px]"
                     animate={{ y: [-10, -40], opacity: [1, 0], scale: [1, 0.2] }}
                     transition={{ duration: 0.2, repeat: 3 }}
                   />
                   <motion.div 
                     className="w-4 h-8 bg-yellow-300 rounded-full blur-[1px]"
                     animate={{ y: [-10, -40], opacity: [1, 0], scale: [1, 0.2] }}
                     transition={{ duration: 0.2, repeat: 3 }}
                   />
                </div>
              )}
            </div>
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
      </motion.div>

      {/* Starting Light Countdown Sequence */}
      <AnimatePresence>
        {countdown !== null && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <div className="flex gap-6 p-8 bg-gray-900 rounded-[40px] border-8 border-gray-800 shadow-[0_0_100px_rgba(0,0,0,1)]">
              {[3, 2, 1].map((num) => (
                <div key={num} className="flex flex-col items-center gap-4">
                  <motion.div 
                    className={`w-24 h-24 rounded-full border-4 border-black shadow-inner transition-colors duration-300 ${countdown <= num && countdown > 0 ? 'bg-red-500 shadow-[0_0_50px_rgba(239,68,68,1)]' : countdown === 0 ? 'bg-emerald-500 shadow-[0_0_50px_rgba(16,185,129,1)]' : 'bg-gray-800'}`}
                  />
                </div>
              ))}
            </div>
            
            <motion.h1 
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`mt-12 text-[120px] font-black italic tracking-tighter uppercase ${countdown === 0 ? 'text-emerald-400 drop-shadow-[0_0_40px_rgba(16,185,129,0.8)]' : 'text-red-500 drop-shadow-[0_0_40px_rgba(239,68,68,0.8)]'}`}
            >
              {countdown === 0 ? "GO!" : countdown}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
