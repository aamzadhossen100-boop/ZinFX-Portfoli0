import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';

interface SoftwareLogo {
  id: string;
  name: string;
  short: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  glowColor: string;
  scatterX: number; // Horizontal position across floor
  groundY: number;  // Floor level adjustment
  rotate: number;   // Final resting angle
  bounceHeight: number; // Arc height
}

const SOFTWARE_CARGO: SoftwareLogo[] = [
  {
    id: 'ae',
    name: 'After Effects',
    short: 'Ae',
    bgColor: '#000038',
    borderColor: '#9999FF',
    textColor: '#9999FF',
    glowColor: 'rgba(153, 153, 255, 0.4)',
    scatterX: -260,
    groundY: 10,
    rotate: -25,
    bounceHeight: 40,
  },
  {
    id: 'ps',
    name: 'Photoshop',
    short: 'Ps',
    bgColor: '#001E36',
    borderColor: '#31A8FF',
    textColor: '#31A8FF',
    glowColor: 'rgba(49, 168, 255, 0.4)',
    scatterX: -175,
    groundY: 12,
    rotate: 18,
    bounceHeight: 32,
  },
  {
    id: 'ai',
    name: 'Illustrator',
    short: 'Ai',
    bgColor: '#331100',
    borderColor: '#FF9A00',
    textColor: '#FF9A00',
    glowColor: 'rgba(255, 154, 0, 0.4)',
    scatterX: -90,
    groundY: 8,
    rotate: -14,
    bounceHeight: 36,
  },
  {
    id: 'pr',
    name: 'Premiere Pro',
    short: 'Pr',
    bgColor: '#2B0033',
    borderColor: '#EA3DFF',
    textColor: '#EA3DFF',
    glowColor: 'rgba(234, 61, 255, 0.4)',
    scatterX: -5,
    groundY: 14,
    rotate: 22,
    bounceHeight: 45,
  },
  {
    id: 'capcut',
    name: 'CapCut',
    short: 'Cc',
    bgColor: '#121212',
    borderColor: '#00F5FF',
    textColor: '#00F5FF',
    glowColor: 'rgba(0, 245, 255, 0.4)',
    scatterX: 80,
    groundY: 10,
    rotate: -18,
    bounceHeight: 34,
  },
  {
    id: 'canva',
    name: 'Canva',
    short: 'Ca',
    bgColor: '#002B30',
    borderColor: '#00C4CC',
    textColor: '#00C4CC',
    glowColor: 'rgba(0, 196, 204, 0.4)',
    scatterX: 165,
    groundY: 12,
    rotate: 16,
    bounceHeight: 38,
  },
  {
    id: 'figma',
    name: 'Figma',
    short: 'Fg',
    bgColor: '#221929',
    borderColor: '#FF7262',
    textColor: '#FF7262',
    glowColor: 'rgba(255, 114, 98, 0.4)',
    scatterX: 250,
    groundY: 8,
    rotate: -28,
    bounceHeight: 32,
  }
];

interface TruckCrashAnimationProps {
  onStageChange?: (stage: 'idle' | 'driving' | 'skidding' | 'crashed') => void;
}

export default function TruckCrashAnimation({ onStageChange }: TruckCrashAnimationProps) {
  const [stage, setStage] = useState<'idle' | 'driving' | 'skidding' | 'crashed'>('idle');
  const [impactFlash, setImpactFlash] = useState(false);

  const updateStage = (newStage: 'idle' | 'driving' | 'skidding' | 'crashed') => {
    setStage(newStage);
    if (onStageChange) onStageChange(newStage);
  };

  const startSequence = () => {
    updateStage('driving');
    setImpactFlash(false);

    // Smooth drive -> skid -> crash sequence
    const driveTimer = setTimeout(() => {
      updateStage('skidding');

      const crashTimer = setTimeout(() => {
        updateStage('crashed');
        setImpactFlash(true);

        const flashTimeout = setTimeout(() => {
          setImpactFlash(false);
        }, 250);

        return () => clearTimeout(flashTimeout);
      }, 500);

      return () => clearTimeout(crashTimer);
    }, 1200);

    return () => clearTimeout(driveTimer);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      startSequence();
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto select-none overflow-visible flex flex-col items-center transform-gpu">
      
      {/* Sleek Replay Button floating top-right */}
      <div className="w-full flex justify-end px-2 mb-1 z-40">
        <button
          onClick={startSequence}
          disabled={stage === 'driving' || stage === 'skidding'}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-[#5DD62C]/40 text-[#5DD62C] font-mono text-xs font-bold transition-all active:scale-95 disabled:opacity-40 shadow-lg cursor-pointer"
          title="Replay Truck Crash Scene"
        >
          <LucideIcon name="RotateCcw" size={13} className={stage === 'driving' ? 'animate-spin' : ''} />
          <span>Replay Accident</span>
        </button>
      </div>

      {/* Main Animation Stage Container */}
      <div className="relative w-full h-[120px] flex items-center justify-center overflow-visible">
        
        {/* Ambient impact flash (Lightweight opacity) */}
        <AnimatePresence>
          {impactFlash && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.5, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="absolute inset-0 bg-[#5DD62C]/20 rounded-3xl pointer-events-none z-30"
            />
          )}
        </AnimatePresence>

        {/* --- MAIN ZinFX BRAND TITLE --- */}
        <motion.div
          animate={
            stage === 'crashed'
              ? {
                  x: [-8, 10, -5, 2, 0],
                  y: [-4, 4, -2, 0],
                  rotate: [-1.5, 1.5, 0],
                }
              : { x: 0, y: 0, rotate: 0 }
          }
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative z-10 text-center flex flex-col items-center justify-center pointer-events-none transform-gpu"
        >
          <h1 className="text-7xl sm:text-8xl md:text-9xl font-black text-[#F8F8F8] leading-none tracking-tight font-heading relative">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5DD62C] via-[#B2F88E] to-[#5DD62C]">
              ZinFX
            </span>

            {/* Spark particles bursting off title on impact (6 lightweight dots) */}
            {stage === 'crashed' && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible z-40">
                {Array.from({ length: 6 }).map((_, i) => {
                  const angle = (i / 6) * Math.PI * 2;
                  const distance = 55 + (i % 2) * 20;
                  const sparkX = Math.cos(angle) * distance;
                  const sparkY = Math.sin(angle) * distance;

                  return (
                    <motion.div
                      key={`spark-${i}`}
                      initial={{ opacity: 1, scale: 0.2, x: 0, y: 0 }}
                      animate={{
                        opacity: [1, 0],
                        scale: [0.8, 1.2, 0],
                        x: sparkX,
                        y: sparkY,
                      }}
                      transition={{ duration: 0.4, delay: i * 0.02, ease: 'easeOut' }}
                      className="absolute w-2 h-2 rounded-full bg-[#5DD62C]"
                    />
                  );
                })}
              </div>
            )}
          </h1>
        </motion.div>

        {/* Skid mark on track */}
        {(stage === 'skidding' || stage === 'crashed') && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute right-[12%] top-[85px] w-[45%] h-1 bg-zinc-900 rounded-full origin-right pointer-events-none z-0"
          />
        )}

        {/* --- TRUCK MODEL WITH 2 WHEELS --- */}
        <div className="absolute top-[10px] right-0 z-20 pointer-events-none transform-gpu">
          <motion.div
            initial={{ x: 450, y: 0, rotate: 0 }}
            animate={
              stage === 'driving'
                ? { x: 100, y: 0, rotate: 0 }
                : stage === 'skidding'
                ? { x: 30, y: 0, rotate: [0, -6, 8] }
                : stage === 'crashed'
                ? {
                    // Smooth 3-step tumble to ground floor
                    x: [30, 20, 10],
                    y: [0, 160, 310],
                    rotate: [0, -45, -90],
                  }
                : { x: 450, y: 0, rotate: 0 }
            }
            transition={
              stage === 'driving'
                ? { duration: 1.2, ease: [0.25, 0.1, 0.25, 1.0] }
                : stage === 'skidding'
                ? { duration: 0.5, ease: 'easeOut' }
                : stage === 'crashed'
                ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                : { duration: 0 }
            }
            className="relative w-44 sm:w-56 h-20 sm:h-24"
          >
            {/* Crash Warning Badge */}
            {stage === 'crashed' && (
              <div className="absolute -top-6 left-8 z-30 px-2 py-0.5 rounded bg-red-600 text-white font-mono text-[10px] font-black flex items-center gap-1 shadow-md border border-red-400">
                <LucideIcon name="AlertTriangle" size={12} />
                <span>ACCIDENT!</span>
              </div>
            )}

            {/* REALISTIC SVG TRUCK WITH 2 WHEELS */}
            <svg viewBox="0 0 240 100" className="w-full h-full">
              <defs>
                <linearGradient id="truck-cabin-grad-opt" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8cf562" />
                  <stop offset="50%" stopColor="#5DD62C" />
                  <stop offset="100%" stopColor="#1e4d0b" />
                </linearGradient>

                <linearGradient id="truck-cargo-grad-opt" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3a3a3c" />
                  <stop offset="100%" stopColor="#141415" />
                </linearGradient>

                <linearGradient id="chrome-metallic-opt" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="50%" stopColor="#a1a1aa" />
                  <stop offset="100%" stopColor="#27272a" />
                </linearGradient>
              </defs>

              {/* Cargo Box */}
              <rect x="70" y="12" width="160" height="62" rx="6" fill="url(#truck-cargo-grad-opt)" stroke="#444" strokeWidth="1.5" />
              
              {/* Corrugated Ribs */}
              {Array.from({ length: 7 }).map((_, idx) => (
                <line key={`rib-${idx}`} x1={92 + idx * 20} y1="14" x2={92 + idx * 20} y2="72" stroke="#111" strokeWidth="2" opacity="0.6" />
              ))}

              {/* ZINFX CARGO Text */}
              <rect x="90" y="24" width="120" height="38" rx="4" fill="#0A0A0A" stroke="#5DD62C" strokeWidth="1" />
              <text x="150" y="48" fill="#5DD62C" fontFamily="monospace" fontWeight="900" fontSize="14" textAnchor="middle" letterSpacing="1">
                ZINFX CARGO
              </text>

              {/* Truck Cabin */}
              <path d="M 75 22 L 35 22 L 10 48 L 10 74 L 75 74 Z" fill="url(#truck-cabin-grad-opt)" stroke="#5DD62C" strokeWidth="1.5" />
              <path d="M 75 12 L 42 12 L 35 22 L 75 22 Z" fill="#337418" />

              {/* Windshield */}
              <path d="M 36 26 L 16 46 L 45 46 L 45 26 Z" fill="#0284c7" opacity="0.8" />

              {/* Chrome Bumper */}
              <rect x="5" y="66" width="12" height="12" rx="2" fill="url(#chrome-metallic-opt)" />

              {/* Headlights */}
              <circle cx="12" cy="56" r="3.5" fill="#ffffff" />

              {/* EXACTLY 2 WHEELS */}
              <g>
                {/* 1. Front Wheel */}
                <g>
                  <circle cx="38" cy="76" r="13" fill="#141415" stroke="#3f3f46" strokeWidth="2.5" />
                  <circle cx="38" cy="76" r="6" fill="url(#chrome-metallic-opt)" />
                </g>
                
                {/* 2. Rear Wheel */}
                <g>
                  <circle cx="180" cy="76" r="13" fill="#141415" stroke="#3f3f46" strokeWidth="2.5" />
                  <circle cx="180" cy="76" r="6" fill="url(#chrome-metallic-opt)" />
                </g>
              </g>
            </svg>

            {/* Cargo Loaded Icons Pre-crash */}
            {(stage === 'driving' || stage === 'skidding') && (
              <div className="absolute top-2 right-4 w-28 h-10 flex items-center justify-center gap-1 opacity-90">
                {SOFTWARE_CARGO.slice(0, 4).map((logo) => (
                  <div
                    key={`loaded-${logo.id}`}
                    className="w-5 h-5 rounded flex items-center justify-center font-bold font-mono text-[10px] border shadow"
                    style={{ backgroundColor: logo.bgColor, borderColor: logo.borderColor, color: logo.textColor }}
                  >
                    {logo.short}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* --- SPILLED SOFTWARE CARGO LOGOS (FALLING TO BOTTOM FLOOR) --- */}
        <AnimatePresence>
          {stage === 'crashed' && (
            <div className="absolute inset-0 pointer-events-auto z-30 transform-gpu">
              {SOFTWARE_CARGO.map((logo, index) => (
                <motion.div
                  key={`spilled-logo-${logo.id}`}
                  initial={{ x: 100, y: -10, rotate: 0, opacity: 0 }}
                  animate={{
                    x: [100, logo.scatterX],
                    y: [-10, 310 + logo.groundY],
                    rotate: [0, logo.rotate],
                    opacity: 1,
                  }}
                  transition={{
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                    delay: index * 0.03,
                  }}
                  whileHover={{
                    scale: 1.25,
                    y: 300 + logo.groundY,
                    rotate: 0,
                    zIndex: 60,
                  }}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer group transform-gpu"
                  title={logo.name}
                >
                  {/* Clean 3D Software Badge */}
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 shadow-xl flex items-center justify-center font-black font-mono text-sm sm:text-base tracking-tight relative transition-transform duration-200 group-hover:border-white"
                    style={{
                      backgroundColor: `${logo.bgColor}F5`,
                      borderColor: logo.borderColor,
                      color: logo.textColor,
                    }}
                  >
                    <span className="relative z-10">{logo.short}</span>
                  </div>

                  {/* Tooltip on Hover */}
                  <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-200 text-[10px] font-sans font-semibold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md z-50">
                    {logo.name}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
