import React, { useState } from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';
import { useData } from './DataContext';
import TruckCrashAnimation from './TruckCrashAnimation';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const { siteConfig } = useData();
  const { hero } = siteConfig;
  const [crashStage, setCrashStage] = useState<'idle' | 'driving' | 'skidding' | 'crashed'>('idle');

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex flex-col items-center justify-center bg-[#0F0F0F] pt-24 pb-28 overflow-hidden transform-gpu"
    >
      {/* Background Ambient Glows (Lightweight CSS radial gradients, zero blur filters) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(93,214,44,0.08)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Clean Grid Overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-8 w-full relative z-10 text-center flex flex-col items-center justify-center">
        {/* Brand Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-[#5DD62C]/30 text-[#5DD62C] font-mono text-xs font-semibold mb-2 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#5DD62C] animate-pulse" />
          <span>Creative VFX & Thumbnail Specialist</span>
        </motion.div>

        {/* Truck Crash Scene & ZinFX Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="w-full relative z-20"
        >
          <TruckCrashAnimation onStageChange={setCrashStage} />
        </motion.div>

        {/* Subtitle */}
        <motion.div
          animate={
            crashStage === 'crashed'
              ? { y: [0, 4, 0] }
              : { y: 0 }
          }
          transition={{ duration: 0.3, delay: 0.25 }}
          className="relative z-10 my-6 max-w-2xl transform-gpu"
        >
          <p className="text-base sm:text-lg md:text-xl text-zinc-400 leading-relaxed font-sans">
            {hero.subtitle || "Handcrafting conversion-focused YouTube thumbnails, premium social media layouts, and high-energy custom graphics that command absolute attention."}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          animate={
            crashStage === 'crashed'
              ? { y: [0, 5, 0] }
              : { y: 0 }
          }
          transition={{ duration: 0.3, delay: 0.4 }}
          className="relative z-10 flex flex-col sm:flex-row items-center gap-4 my-2 transform-gpu"
        >
          <button
            onClick={() => onNavigate('portfolio')}
            className="px-8 py-3.5 rounded-xl bg-[#5DD62C] hover:bg-[#5DD62C]/90 text-[#0F0F0F] font-bold text-base transition-all duration-200 shadow-md hover:scale-[1.02] flex items-center gap-2 group cursor-pointer"
            id="hero-view-portfolio-btn"
          >
            <span>Explore Portfolio</span>
            <LucideIcon name="ChevronRight" size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 font-bold text-base transition-all duration-200 hover:scale-[1.02] flex items-center gap-2 cursor-pointer"
            id="hero-contact-btn"
          >
            <span>Get in Touch</span>
            <LucideIcon name="ArrowRight" size={18} />
          </button>
        </motion.div>

        {/* Bottom Landing Floor Zone */}
        <div className="relative w-full max-w-3xl mt-12 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-[11px] font-mono text-zinc-600">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DD62C]/60" />
            CRASH DEBRIS LANDING ZONE
          </span>
          <span>GROUND LEVEL</span>
        </div>
      </div>
    </section>
  );
}
