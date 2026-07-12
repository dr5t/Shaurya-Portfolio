"use client";

import React, { useRef, useState, useEffect, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import Link from "next/link";
import confetti from "canvas-confetti";
import { AMBASSADOR_ROLES, INTERNSHIPS } from "@/constants";
import { AnimatedButton } from "@/components/sub/animated-button";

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

const getStopIndex = (indexInTimeline: number) => {
  return TIMELINE_DATA.slice(0, indexInTimeline).filter(item => item.isStop).length;
};

let carAudio: HTMLAudioElement | null = null;
let startupAudio: HTMLAudioElement | null = null;

const initCarAudio = () => {
  if (typeof window !== 'undefined' && !carAudio) {
    carAudio = new Audio('/wings_of_freedom-f1-racing-car-sound-430459.mp3');
    carAudio.loop = true; 
  }
};

const playStartupSound = () => {
  try {
    if (typeof window !== 'undefined' && !startupAudio) {
      startupAudio = new Audio('/dragon-studio-car-engine-roaring-376881.mp3');
    }
    if (startupAudio) {
      startupAudio.currentTime = 0;
      startupAudio.play().catch(e => console.error("Startup audio error", e));
    }
  } catch (e) { console.error("Audio error", e); }
};

const playEngineRev = () => {
  try {
    initCarAudio();
    if (carAudio) {
      carAudio.currentTime = 0; 
      carAudio.play().catch(e => console.error("Audio play error", e));
    }
  } catch (e) { console.error("Audio error", e); }
};

const playBrakeSqueal = () => {
  try {
    if (carAudio) {
      carAudio.pause();
      carAudio.currentTime = 0; 
    }
  } catch (e) { console.error("Audio pause error", e); }
};

let firecrackerAudio: HTMLAudioElement | null = null;
const playFirecracker = () => {
  try {
    if (typeof window !== 'undefined' && !firecrackerAudio) {
      firecrackerAudio = new Audio('/firecracker.mp3');
    }
    if (firecrackerAudio) {
      firecrackerAudio.currentTime = 0;
      firecrackerAudio.play().catch(e => console.error("Firecracker error", e));
    }
  } catch (e) { console.error("Audio error", e); }
};

const fireConfetti = () => {
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

  const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

  const interval: any = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
  }, 250);
};

const AnalogueSpeedometer = ({ speed }: { speed: number }) => {
  const maxSpeed = 320;
  const angleRange = 260;
  const minAngle = -130;
  
  const currentAngle = minAngle + (Math.min(speed, maxSpeed) / maxSpeed) * angleRange;

  const ticks = [];
  for (let i = 0; i <= maxSpeed; i += 20) {
    const isMajor = i % 40 === 0;
    const tickAngle = minAngle + (i / maxSpeed) * angleRange;
    ticks.push(
      <g key={i} transform={`rotate(${tickAngle} 100 100)`}>
        <line x1="100" y1="20" x2="100" y2={isMajor ? "35" : "25"} stroke={isMajor ? "white" : "#666"} strokeWidth={isMajor ? "3" : "1.5"} />
        {isMajor && (
          <text x="100" y="55" fill="white" fontSize="12" textAnchor="middle" transform={`rotate(${-tickAngle} 100 55)`} className="font-bold">
            {i}
          </text>
        )}
      </g>
    );
  }

  return (
    <div className="relative w-48 h-48 bg-gray-950 rounded-full border-4 border-gray-800 shadow-[inset_0_0_20px_rgba(0,0,0,1),0_0_15px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', backgroundSize: '10px 10px' }} />
      
      <svg width="200" height="200" viewBox="0 0 200 200" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-lg">
        <circle cx="100" cy="100" r="90" fill="none" stroke="#222" strokeWidth="8" />
        
        {ticks}

        <g transform={`rotate(${currentAngle} 100 100)`} className="transition-transform duration-75 ease-linear">
          <polygon points="98,100 102,100 100,120" fill="#440000" />
          <polygon points="97,100 103,100 100,25" fill="#ef4444" className="drop-shadow-[0_0_8px_rgba(239,68,68,1)]" />
          <circle cx="100" cy="100" r="10" fill="#111" stroke="#333" strokeWidth="2" />
          <circle cx="100" cy="100" r="4" fill="#ef4444" />
        </g>
      </svg>
      
      <div className="absolute bottom-6 flex flex-col items-center">
        <span className="text-2xl font-black text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] tracking-tighter leading-none">{Math.round(speed)}</span>
        <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-none">km/h</span>
      </div>
    </div>
  );
};

export default function ExplorePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  const [isMobileDevice, setIsMobileDevice] = useState(false);
  const [coords, setCoords] = useState<{x: number, y: number}[]>([]);
  const [currentStopIndex, setCurrentStopIndex] = useState(-1);
  const [isMoving, setIsMoving] = useState(false);
  const [isBraking, setIsBraking] = useState(false);
  const [speedDisplay, setSpeedDisplay] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeStopIndex, setActiveStopIndex] = useState(-1);
  const [gear, setGear] = useState<"R" | "N" | "D">("N");
  const gearRef = useRef(gear);
  useEffect(() => { gearRef.current = gear; }, [gear]);

  const [isEngineOn, setIsEngineOn] = useState(false);
  const isEngineOnRef = useRef(false);
  useEffect(() => { isEngineOnRef.current = isEngineOn; }, [isEngineOn]);

  const [isAutoTouring, setIsAutoTouring] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(3);

  const distanceRef = useRef(0);
  const velocityRef = useRef(0);
  const isAcceleratingRef = useRef(false);
  const stopDistancesRef = useRef<number[]>([]);
  const requestRef = useRef<number | null>(null);
  const isBrakingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isBrakingPedalRef = useRef(false);
  const autoTouringResumeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showToast = (msg: string, duration: number = 3000) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToastMessage(null), duration);
  };

  const { ref: skillsRef, inView: skillsInView } = useInView({ threshold: 0.1 });

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      const t = setTimeout(() => setCountdown(null), 1000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCountdown(prev => prev! - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  useEffect(() => {
    return () => {
      playBrakeSqueal();
    };
  }, []);

  useEffect(() => {
    const updateCoords = () => {
      if (!containerRef.current) return;
      setIsMobileDevice(window.innerWidth < 768);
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
    };

    setTimeout(updateCoords, 100);
    window.addEventListener('resize', updateCoords);
    return () => window.removeEventListener('resize', updateCoords);
  }, []);

  const roadPath = coords.length > 0 ? coords.reduce((acc, curr, i) => {
    if (i === 0) return `M ${curr.x} ${curr.y - 200} L ${curr.x} ${curr.y}`;
    const prev = coords[i-1];
    const dy = curr.y - prev.y;
    const ctrl1Y = prev.y + dy * 0.25;
    const ctrl2Y = curr.y - dy * 0.25;
    return `${acc} C ${prev.x} ${ctrl1Y}, ${curr.x} ${ctrl2Y}, ${curr.x} ${curr.y}`;
  }, "") : "";

  useEffect(() => {
    if (!pathRef.current || coords.length === 0) return;
    const path = pathRef.current;
    const totalLength = path.getTotalLength();
    const distances: number[] = [];
    let currentIdx = 0;

    for (let d = 0; d <= totalLength; d += 5) {
      const pt = path.getPointAtLength(d);
      if (currentIdx < coords.length) {
        if (pt.y >= coords[currentIdx].y - 5) { 
          distances.push(d);
          currentIdx++;
        }
      }
    }
    while (distances.length < coords.length) {
      distances.push(totalLength);
    }
    stopDistancesRef.current = distances;

    if (currentStopIndexRef.current === -1 && distanceRef.current === 0) {
      const startPt = path.getPointAtLength(0);
      if (carRef.current) {
        carRef.current.style.transform = `translate(${startPt.x - 60}px, ${startPt.y - 60}px) rotate(180deg)`;
      }
    }
  }, [coords, roadPath]);

  const handleGasDown = () => {
    if (countdown !== null) return;
    if (!isEngineOnRef.current) {
      showToast("First start the engine to go!", 3000);
      return;
    }
    if (gearRef.current === "N") {
      showToast("Change the gear to move!", 3000);
      return;
    }
    if (isAutoTouringRef.current) setIsAutoTouring(false);
    if (autoTouringResumeTimeoutRef.current) {
      clearTimeout(autoTouringResumeTimeoutRef.current);
      autoTouringResumeTimeoutRef.current = null;
    }
    isAcceleratingRef.current = true;
    initCarAudio();
    if (carAudio && carAudio.paused) {
      carAudio.play().catch(e => console.error(e));
    }
  };
  const handleGasUp = () => {
    isAcceleratingRef.current = false;
    if (!isBrakingPedalRef.current && !isAutoTouringRef.current) playBrakeSqueal();
  };

  const handleBrakeDown = () => {
    if (countdown !== null) return;
    if (isAutoTouringRef.current) setIsAutoTouring(false);
    if (autoTouringResumeTimeoutRef.current) {
      clearTimeout(autoTouringResumeTimeoutRef.current);
      autoTouringResumeTimeoutRef.current = null;
    }
    isBrakingPedalRef.current = true;
    playBrakeSqueal();
  };
  const handleBrakeUp = () => {
    isBrakingPedalRef.current = false;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "KeyW") {
        e.preventDefault(); 
        handleGasDown();
      }
      if (e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyS") {
        e.preventDefault();
        handleBrakeDown();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "KeyW") handleGasUp();
      if (e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyS") handleBrakeUp();
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [countdown]);

  const currentStopIndexRef = useRef(currentStopIndex);
  useEffect(() => { currentStopIndexRef.current = currentStopIndex; }, [currentStopIndex]);
  const isAutoTouringRef = useRef(isAutoTouring);
  useEffect(() => { isAutoTouringRef.current = isAutoTouring; }, [isAutoTouring]);
  const activeStopIndexRef = useRef(activeStopIndex);
  useEffect(() => { activeStopIndexRef.current = activeStopIndex; }, [activeStopIndex]);

  useEffect(() => {
    let prevAngle = 180;

    const updatePhysics = () => {
      if (!pathRef.current || coords.length === 0) {
        requestRef.current = requestAnimationFrame(updatePhysics);
        return;
      }
      const path = pathRef.current;
      const totalLength = path.getTotalLength();

      const maxSpeed = 12;
      const acceleration = 0.4;
      const friction = 0.5;

      let accelerating = isAcceleratingRef.current;
      if (isAutoTouringRef.current && countdown === null) {
        accelerating = true;
      }
      
      const currentGear = gearRef.current;
      const isBrakingPedal = isBrakingPedalRef.current;
      const engineOn = isEngineOnRef.current;

      if (isBrakingPedal) {
        velocityRef.current *= 0.8; 
        if (Math.abs(velocityRef.current) < 0.5) velocityRef.current = 0;
      } else if (accelerating && engineOn) {
        if (currentGear === "N") {
          velocityRef.current *= friction;
          if (Math.abs(velocityRef.current) < 0.1) velocityRef.current = 0;
        } else if (currentGear === "R") {
          velocityRef.current = Math.max(velocityRef.current - acceleration, -maxSpeed);
        } else if (currentGear === "D" || (isAutoTouringRef.current && countdown === null)) {
          velocityRef.current = Math.min(velocityRef.current + acceleration, maxSpeed);
        }
      } else {
        velocityRef.current *= friction;
        if (Math.abs(velocityRef.current) < 0.1) {
          if (Math.abs(velocityRef.current) > 0) {
            velocityRef.current = 0;
            playBrakeSqueal();
          }
        }
      }

      let newDist = distanceRef.current + velocityRef.current;

      const nextStopIndex = currentStopIndexRef.current + 1;
      if (nextStopIndex < coords.length) {
        const nextStopDist = stopDistancesRef.current[nextStopIndex];
        if (newDist >= nextStopDist && distanceRef.current < nextStopDist) {
          
          if (isAutoTouringRef.current) {
            newDist = nextStopDist;
            velocityRef.current = 0;
            isAcceleratingRef.current = false; 
            isAutoTouringRef.current = false;
            setIsAutoTouring(false);
            autoTouringResumeTimeoutRef.current = setTimeout(() => {
               setIsAutoTouring(true);
               playEngineRev();
            }, 6000); 

            setCurrentStopIndex(nextStopIndex);
            setIsBraking(true);
            playBrakeSqueal();
            if (isBrakingTimeoutRef.current) clearTimeout(isBrakingTimeoutRef.current);
            isBrakingTimeoutRef.current = setTimeout(() => setIsBraking(false), 800);
          } else {
            setCurrentStopIndex(nextStopIndex);
          }
        }
      }

      const currStopDist = currentStopIndexRef.current >= 0 ? stopDistancesRef.current[currentStopIndexRef.current] : 0;
      if (newDist < currStopDist && distanceRef.current >= currStopDist) {
         setCurrentStopIndex(currentStopIndexRef.current - 1);
      }

      if (newDist >= totalLength) {
        newDist = totalLength;
        if (velocityRef.current > 0.5) {
          velocityRef.current = 0;
          setIsAutoTouring(false);
          isAutoTouringRef.current = false;
          setIsBraking(true);
          playBrakeSqueal();
          if (isBrakingTimeoutRef.current) clearTimeout(isBrakingTimeoutRef.current);
          isBrakingTimeoutRef.current = setTimeout(() => setIsBraking(false), 800);
          fireConfetti();
          playFirecracker();
        }
      }

      if (newDist <= 0) {
        newDist = 0;
        if (velocityRef.current < -0.5) {
          velocityRef.current = 0;
          isAcceleratingRef.current = false;
          setIsBraking(true);
          playBrakeSqueal();
          if (isBrakingTimeoutRef.current) clearTimeout(isBrakingTimeoutRef.current);
          isBrakingTimeoutRef.current = setTimeout(() => setIsBraking(false), 800);
        }
      }
      distanceRef.current = newDist;

      const moving = Math.abs(velocityRef.current) > 0.5;
      setIsMoving(moving);

      if (carAudio) {
        if (!moving && !accelerating) {
          if (!carAudio.paused) carAudio.pause();
        } else {
          if (carAudio.paused) carAudio.play().catch(e => console.error(e));
          carAudio.volume = Math.min(1, Math.max(0.1, Math.abs(velocityRef.current) / maxSpeed));
        }
      }

      const speedKmH = Math.round((Math.abs(velocityRef.current) / maxSpeed) * 320);
      setSpeedDisplay(speedKmH);

      let closestStop = -1;
      if (!moving) {
        for (let i = 0; i < stopDistancesRef.current.length; i++) {
          if (Math.abs(newDist - stopDistancesRef.current[i]) < 100) {
            closestStop = i;
            break;
          }
        }
      }
      if (closestStop !== activeStopIndexRef.current) {
        setActiveStopIndex(closestStop);
      }

      if (carRef.current) {
        const pt = path.getPointAtLength(newDist);
        let angle = 180;
        if (newDist + 5 <= totalLength) {
          const nextPt = path.getPointAtLength(newDist + 5);
          angle = Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * (180 / Math.PI) + 90;
        }

        
        let angleDiff = Math.abs(angle - prevAngle);
        if (angleDiff > 180) angleDiff = 360 - angleDiff;
        if (angleDiff > 1.0 && Math.abs(velocityRef.current) > 5) {
           velocityRef.current *= 0.96; 
        }
        prevAngle = angle;

        carRef.current.style.transform = `translate(${pt.x - 60}px, ${pt.y - 60}px) rotate(${angle}deg)`;

        
        if (Math.abs(velocityRef.current) > 9 && containerRef.current) {
          const shakeIntensity = (Math.abs(velocityRef.current) - 9) * 0.8;
          const shakeX = (Math.random() - 0.5) * shakeIntensity;
          const shakeY = (Math.random() - 0.5) * shakeIntensity;
          containerRef.current.style.transform = `translate(${shakeX}px, ${shakeY}px)`;
        } else if (containerRef.current) {
          containerRef.current.style.transform = `translate(0px, 0px)`;
        }

        if (Math.abs(velocityRef.current) > 0.1) {
          const rect = containerRef.current!.getBoundingClientRect();
          window.scrollTo({
            top: window.scrollY + rect.top + pt.y - window.innerHeight / 2,
            behavior: 'auto'
          });
        }
      }

      requestRef.current = requestAnimationFrame(updatePhysics);
    };

    requestRef.current = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [coords.length, countdown]);

  const handleRestart = () => {
    if (coords.length > 0) {
      setCurrentStopIndex(-1);
      distanceRef.current = 0;
      velocityRef.current = 0;
      setIsAutoTouring(false);
      playBrakeSqueal();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main 
      className="min-h-screen w-full bg-[#030014] relative overflow-hidden py-10"
      onClick={() => {
        if (countdown === null && !isEngineOnRef.current) {
          showToast("First start the engine to go!", 3000);
        }
      }}
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] bg-gray-900/90 border border-gray-700 text-white px-6 py-3 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)] backdrop-blur-md font-bold tracking-wider uppercase text-sm pointer-events-none"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!skillsInView && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed top-24 left-6 z-[100]"
          >
            <Link 
              href="/#experience" 
              className="inline-flex items-center gap-2 text-white hover:text-cyan-400 transition-colors py-3 px-6 rounded-full bg-[#030014]/80 hover:bg-white/10 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.2)] backdrop-blur-md font-bold"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
              Back
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!skillsInView && currentStopIndex >= coords.length - 1 && coords.length > 0 && (
          <motion.div className="fixed top-24 right-6 z-[100]">
            <motion.button 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={handleRestart}
              className="relative w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 border-[6px] border-[#333] bg-gradient-to-b from-[#4ade80] to-[#16a34a] hover:brightness-110 active:scale-95 group shadow-[0_15px_25px_rgba(0,0,0,0.8),inset_0_10px_10px_rgba(255,255,255,0.5),inset_0_-10px_20px_rgba(0,0,0,0.6)]"
            >
              <div className="absolute inset-0 rounded-full border-[2px] border-white/30 pointer-events-none" />
              <div className="absolute -inset-[6px] rounded-full border border-black pointer-events-none shadow-[0_0_10px_rgba(0,0,0,1)]" />
              
              <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[60%] h-[30%] bg-white/40 rounded-full blur-[1px] opacity-80 pointer-events-none" />

              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={4} stroke="white" className="w-12 h-12 relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              
              <span className="text-white font-black text-[10px] tracking-widest mt-1 relative z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
                RESTART
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!skillsInView && (
          <div className="fixed bottom-6 md:bottom-10 left-2 md:left-6 z-[100] scale-[0.5] sm:scale-75 md:scale-100 origin-bottom-left">
            <motion.div 
              initial={{ opacity: 0, y: 50 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 50 }}
              className="flex flex-col items-start gap-4"
            >
              <button
            onClick={(e) => {
              e.stopPropagation();
              const nextState = !isEngineOn;
              setIsEngineOn(nextState);
              if (nextState) {
                 playStartupSound();
              } else {
                 playBrakeSqueal();
                 setIsAutoTouring(false); 
              }
            }}
            className={`relative w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 border-2 border-[#111] bg-gradient-to-b from-[#2a2a2a] to-[#0a0a0a] active:scale-95 group`}
            style={{
              boxShadow: isEngineOn 
                ? '0 0 50px 15px rgba(239, 68, 68, 0.5), inset 0 0 20px rgba(0,0,0,1)'
                : '0 0 50px 15px rgba(16, 185, 129, 0.5), inset 0 0 20px rgba(0,0,0,1)'
            }}
          >
            <div className="relative z-10 flex flex-col items-center gap-1">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth={3} 
                stroke={isEngineOn ? "#ef4444" : "#10b981"} 
                className={`w-10 h-10 transition-colors duration-300`}
                style={{
                  filter: isEngineOn 
                    ? 'drop-shadow(0 0 8px rgba(239,68,68,1))' 
                    : 'drop-shadow(0 0 8px rgba(16,185,129,0.8))'
                }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 5.636a9 9 0 1012.728 0M12 3v9" />
              </svg>
            </div>
            <div className="absolute inset-1 rounded-full border border-white/5 pointer-events-none" />
          </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!skillsInView && (
          <div className="fixed bottom-6 md:bottom-10 right-2 md:right-6 z-[100] scale-[0.5] sm:scale-75 md:scale-100 origin-bottom-right">
            <motion.div 
              initial={{ opacity: 0, y: 50 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 50 }}
              className="flex flex-col items-end gap-3 md:gap-4"
            >

            <div className="flex items-end gap-3 md:gap-6 bg-gradient-to-t from-gray-900 to-gray-950 p-3 md:p-4 pr-4 md:pr-6 rounded-[2rem] border-2 border-gray-800 shadow-[0_10px_40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          <div className="flex flex-col gap-4 self-center pr-4">
            <div className="bg-black/50 p-3 rounded-xl border border-gray-800 flex flex-col items-center min-w-[100px] shadow-inner">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Progress</span>
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-600">
                {Math.max(0, currentStopIndex + 1)}<span className="text-sm text-gray-600 ml-1">/{STOPS.length}</span>
              </span>
            </div>
          </div>
          <AnalogueSpeedometer speed={speedDisplay} />
        </div>

        <div className="flex gap-2 md:gap-4 items-end">
            {/* Autopilot Toggle */}
            <div 
              onClick={(e) => {
                e.stopPropagation();
                if (countdown !== null) return;
                const nextState = !isAutoTouring;
                setIsAutoTouring(nextState);
                if (nextState) {
                  if (!isEngineOn) {
                    setIsEngineOn(true);
                    playStartupSound();
                  }
                  if (gear === "N") setGear("D");
                  playEngineRev();
                } else {
                  playBrakeSqueal();
                  showToast("Driver holds the steering", 3000);
                }
              }}
              className={`relative flex items-center h-14 px-4 rounded-xl cursor-pointer transition-all border-4 ${
                countdown !== null 
                  ? "border-gray-900 opacity-50 cursor-not-allowed"
                  : isAutoTouring
                  ? "border-purple-600 shadow-[0_0_20px_rgba(147,51,234,0.5)] bg-purple-900/30"
                  : "border-gray-800 bg-gray-900 hover:border-gray-700"
              }`}
            >
              <span className={`mr-4 font-bold text-xs tracking-widest uppercase ${isAutoTouring ? 'text-purple-400' : 'text-gray-500'}`}>
                {isAutoTouring ? 'Auto ON' : 'Auto OFF'}
              </span>
              <div className={`w-12 h-6 rounded-full relative transition-colors ${isAutoTouring ? 'bg-purple-600' : 'bg-gray-700'}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${isAutoTouring ? 'left-1 translate-x-6' : 'left-1'}`} />
              </div>
            </div>

            {/* Gearbox */}
            <div className="flex flex-col bg-gray-900 p-2 rounded-2xl border-4 border-gray-800 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
              {(["R", "N", "D"] as const).map(g => (
                <button
                  key={g}
                  onClick={(e) => {
                    e.stopPropagation();
                    setGear(g);
                    if (g !== "N") {
                      if (!isEngineOnRef.current) {
                        showToast("First start the engine to go!", 3000);
                        return;
                      }
                      playEngineRev();
                      velocityRef.current = g === "D" ? 3 : -2;
                    }
                  }}
                  className={`w-10 h-10 rounded-xl font-black text-lg flex items-center justify-center transition-all ${
                    gear === g 
                      ? g === "R" ? "bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.6)]" 
                        : g === "N" ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.6)]"
                        : "bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.6)]"
                      : "text-gray-500 hover:bg-gray-800"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Brake Pedal */}
            <button
              onMouseDown={handleBrakeDown}
              onMouseUp={handleBrakeUp}
              onMouseLeave={handleBrakeUp}
              onTouchStart={handleBrakeDown}
              onTouchEnd={handleBrakeUp}
              disabled={countdown !== null}
              className={`relative w-20 h-24 rounded-t-xl rounded-b-md border-b-8 border-gray-950 transition-all select-none flex flex-col items-center justify-center overflow-hidden ${
                countdown !== null 
                  ? "bg-gray-900 border-gray-950 cursor-not-allowed translate-y-2"
                  : "bg-gradient-to-b from-gray-300 to-gray-500 hover:from-gray-200 hover:to-gray-400 active:translate-y-2 active:border-b-0 cursor-pointer shadow-[0_10px_20px_rgba(0,0,0,0.5)] active:shadow-none"
              }`}
            >
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(90deg, #000 2px, transparent 2px)', backgroundSize: '6px 100%' }} />
              <span className="text-gray-800 font-black tracking-widest text-sm z-10 rotate-90">BRAKE</span>
            </button>

            {/* Gas Pedal */}
            <button
              onMouseDown={handleGasDown}
              onMouseUp={handleGasUp}
              onMouseLeave={handleGasUp}
              onTouchStart={handleGasDown}
              onTouchEnd={handleGasUp}
              disabled={countdown !== null}
              className={`relative w-14 h-32 rounded-t-xl rounded-b-md border-b-8 border-gray-950 transition-all select-none flex flex-col items-center justify-center overflow-hidden ${
                countdown !== null 
                  ? "bg-gray-900 border-gray-950 cursor-not-allowed translate-y-2"
                  : "bg-gradient-to-b from-gray-700 to-gray-900 hover:from-gray-600 hover:to-gray-800 active:translate-y-2 active:border-b-0 cursor-pointer shadow-[0_10px_20px_rgba(0,0,0,0.5)] active:shadow-none"
              }`}
            >
               <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(0deg, #000 2px, transparent 2px)', backgroundSize: '100% 8px' }} />
               <span className="text-gray-400 font-black tracking-widest text-xs z-10 rotate-90">GAS</span>
            </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

      <motion.div 
        className="max-w-4xl mx-auto px-6 relative mt-32" 
        ref={containerRef}
      >

        {coords.length > 0 && (
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ minHeight: "2000px" }}>
            <path ref={pathRef} d={roadPath} stroke="#1f2937" strokeWidth="60" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={roadPath} stroke="rgba(6, 182, 212, 0.3)" strokeWidth="68" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={roadPath} stroke="#facc15" strokeWidth="6" strokeDasharray="25 25" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {coords.length > 0 && (
          <div
            ref={carRef}
            className="absolute z-50 flex items-center justify-center filter drop-shadow-[0_0_15px_rgba(112,66,248,0.8)] top-0 left-0"
            style={{ transformOrigin: 'center' }}
          >

            <motion.div 
              className="w-[120px] h-[120px] relative pointer-events-none drop-shadow-[0_0_20px_rgba(6,182,212,0.8)]"
              animate={isMoving ? { y: [-1, 1, 0], x: [-0.5, 0.5, 0] } : {}}
              transition={{ repeat: isMoving ? Infinity : 0, duration: 0.2 }}
            >
              <Image 
                src="/formula.png-removebg-preview.png" 
                alt="Formula 1 Car" 
                fill 
                className="object-contain"
                priority
              />

              {isMoving && (
                <motion.div 
                  className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-4 h-8 bg-gradient-to-t from-orange-500 via-yellow-400 to-transparent rounded-full blur-[2px]"
                  animate={{ height: [20, 35, 20], opacity: [0.8, 1, 0.8] }}
                  transition={{ repeat: Infinity, duration: 0.1 }}
                />
              )}
            </motion.div>
          </div>
        )}

        <div className="flex flex-col gap-24 pt-10 pb-20 relative z-10">
          {TIMELINE_DATA.map((item, index) => {
            if (item.isHeader) {
              return (
                <div key={index} className="w-full flex justify-center py-10 relative z-[60]">
                  <h2 className="text-xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-center drop-shadow-[0_0_15px_rgba(112,66,248,0.5)] bg-[#030014]/80 backdrop-blur-md px-5 py-2.5 md:px-8 md:py-4 rounded-full border border-purple-500/20">
                    {item.title}
                  </h2>
                </div>
              );
            }

            const stopIndex = getStopIndex(index);
            const isLeft = stopIndex % 2 === 0;
            const isActive = activeStopIndex === stopIndex && !isMoving;
            const isHovered = hoveredIndex === stopIndex;
            const showTitle = isActive || isHovered;

            return (
              <div 
                key={index} 
                className={`w-full flex ${isLeft ? "justify-start" : "justify-end"} relative h-24`} 
                onMouseEnter={() => setHoveredIndex(stopIndex)}
                onMouseLeave={() => setHoveredIndex(null)}
              >

                <div 
                  ref={(el) => { stopRefs.current[stopIndex] = el }}
                  className={`absolute top-0 ${isLeft ? "left-1/4" : "right-1/4"} w-10 h-10 -translate-x-1/2 flex items-center justify-center z-10`}
                >
                  <div className="w-2 h-20 bg-gradient-to-b from-gray-400 to-gray-700 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.8)]" />
                </div>

                <motion.div 
                  className={`absolute top-0 ${isLeft ? "left-[10%] md:left-[30%]" : "right-[10%] md:right-[30%]"} z-20`}
                  animate={{ 
                    width: showTitle ? (isMobileDevice ? Math.min(290, window.innerWidth - 32) : 400) : (isMobileDevice ? 56 : 80),
                    height: isActive ? "auto" : (isMobileDevice ? 56 : 80),
                    zIndex: showTitle ? 40 : 20
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  <div className={`w-full bg-[#030014]/90 backdrop-blur-xl rounded-[20px] overflow-hidden border transition-colors duration-500 shadow-[0_0_20px_rgba(0,0,0,0.5)] ${
                    isActive ? "border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.4)]" : showTitle ? "border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.3)]" : "border-white/10"
                  }`}>

                    <div className="flex items-center gap-2 md:gap-4 p-2 md:p-4 cursor-pointer">
                      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full p-1.5 md:p-2 shrink-0 flex items-center justify-center border transition-colors ${showTitle ? 'bg-white/20 border-cyan-400/50' : 'bg-white/10 border-cyan-400/30'}`}>
                        <img src={item.icon} alt={item.title} width={isMobileDevice ? "24" : "30"} height={isMobileDevice ? "24" : "30"} className="object-contain" />
                      </div>
                      <div className="whitespace-nowrap overflow-hidden opacity-0" style={{ opacity: showTitle ? 1 : 0, transition: "opacity 0.3s 0.2s" }}>
                        <h3 className="text-base md:text-lg font-bold text-white truncate w-[180px] md:w-[280px]">{item.title}</h3>
                        <p className="text-cyan-400 font-bold text-xs uppercase">{item.company}</p>
                      </div>
                    </div>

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

      
      <div ref={skillsRef} className="max-w-5xl mx-auto px-6 py-20 relative z-[100] border-t border-white/10">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-10 text-center uppercase tracking-widest">
          Professional Skills
        </h2>
        <div className="grid grid-cols-2 gap-2.5 md:flex md:flex-wrap md:justify-center md:gap-4">
          {[
            "Community Leadership", "Technical Mentorship", "Public Speaking",
            "Event Management", "Cloud Computing (AWS)", "Full Stack Development",
            "Software Development", "Web Development", "Technical Documentation",
            "Team Collaboration", "Project Management", "Problem Solving"
          ].map((skill, index) => (
            <AnimatedButton
              key={index}
              className="w-full md:w-auto px-3 py-2 md:px-6 md:py-3 text-xs md:text-sm rounded-full bg-[#030014]/80 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-md text-gray-300 font-semibold cursor-default"
            >
              {skill}
            </AnimatedButton>
          ))}
        </div>
      </div>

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
