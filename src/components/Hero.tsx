/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';
import { useData } from './DataContext';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const { siteConfig } = useData();
  const { hero } = siteConfig;

  // Floating software icons configuration with premium 3D elements (front and back face design)
  const floatingSoftwareIcons = [
    {
      name: 'Adobe Photoshop',
      id: 'photoshop',
      delay: 0,
      duration: 7,
      className: 'top-[16%] left-[4%] sm:left-[8%] md:left-[10%] lg:left-[12%]',
      svgFront: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ps-bevel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00c8ff" />
              <stop offset="50%" stopColor="#0072ff" />
              <stop offset="100%" stopColor="#002244" />
            </linearGradient>
            <linearGradient id="ps-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0a2a4a" />
              <stop offset="100%" stopColor="#021020" />
            </linearGradient>
            <linearGradient id="ps-shine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="4" y="8" width="120" height="116" rx="24" fill="#001222" />
          <rect x="4" y="4" width="120" height="116" rx="24" fill="url(#ps-bg-grad)" stroke="url(#ps-bevel-grad)" strokeWidth="5" />
          <path d="M 6,30 C 30,10 80,4 122,4 L 122,16 C 80,16 30,22 6,42 Z" fill="url(#ps-shine)" pointerEvents="none" />
          <text x="65" y="82" fill="#001830" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="-2">Ps</text>
          <text x="63" y="80" fill="#00c8ff" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="-2">Ps</text>
        </svg>
      ),
      svgBack: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="back-glow-ps" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5dd62c" />
              <stop offset="100%" stopColor="#00c8ff" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="120" height="120" rx="24" fill="#141414" stroke="url(#back-glow-ps)" strokeWidth="4" />
          <circle cx="64" cy="64" r="36" fill="none" stroke="#222" strokeWidth="2" strokeDasharray="4 8" />
          <circle cx="64" cy="64" r="44" fill="none" stroke="#333" strokeWidth="1" />
          <text x="63" y="80" fill="#5dd62c" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="46" textAnchor="middle" letterSpacing="-2" style={{ filter: 'drop-shadow(0 0 10px #5dd62c)' }}>Ps</text>
        </svg>
      )
    },
    {
      name: 'Adobe Illustrator',
      id: 'illustrator',
      delay: 1.2,
      duration: 8,
      className: 'top-[28%] right-[4%] sm:right-[8%] md:right-[10%] lg:right-[12%]',
      svgFront: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ai-bevel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffc000" />
              <stop offset="50%" stopColor="#ff7c00" />
              <stop offset="100%" stopColor="#441a00" />
            </linearGradient>
            <linearGradient id="ai-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2c1400" />
              <stop offset="100%" stopColor="#100600" />
            </linearGradient>
            <linearGradient id="ai-shine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="4" y="8" width="120" height="116" rx="24" fill="#1b0a00" />
          <rect x="4" y="4" width="120" height="116" rx="24" fill="url(#ai-bg-grad)" stroke="url(#ai-bevel-grad)" strokeWidth="5" />
          <path d="M 6,30 C 30,10 80,4 122,4 L 122,16 C 80,16 30,22 6,42 Z" fill="url(#ai-shine)" pointerEvents="none" />
          <text x="65" y="82" fill="#1a0c00" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="-2">Ai</text>
          <text x="63" y="80" fill="#ff9a00" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="-2">Ai</text>
        </svg>
      ),
      svgBack: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="back-glow-ai" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5dd62c" />
              <stop offset="100%" stopColor="#ff9a00" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="120" height="120" rx="24" fill="#141414" stroke="url(#back-glow-ai)" strokeWidth="4" />
          <circle cx="64" cy="64" r="36" fill="none" stroke="#222" strokeWidth="2" strokeDasharray="4 8" />
          <circle cx="64" cy="64" r="44" fill="none" stroke="#333" strokeWidth="1" />
          <text x="63" y="80" fill="#5dd62c" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="46" textAnchor="middle" letterSpacing="-2" style={{ filter: 'drop-shadow(0 0 10px #5dd62c)' }}>Ai</text>
        </svg>
      )
    },
    {
      name: 'Adobe Premiere Pro',
      id: 'premiere',
      delay: 0.6,
      duration: 7.5,
      className: 'bottom-[28%] left-[6%] sm:left-[10%] md:left-[12%] lg:left-[14%]',
      svgFront: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pr-bevel-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ea3dff" />
              <stop offset="50%" stopColor="#9a00e0" />
              <stop offset="100%" stopColor="#300050" />
            </linearGradient>
            <linearGradient id="pr-bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#200035" />
              <stop offset="100%" stopColor="#0b0015" />
            </linearGradient>
            <linearGradient id="pr-shine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="30%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="4" y="8" width="120" height="116" rx="24" fill="#0f001b" />
          <rect x="4" y="4" width="120" height="116" rx="24" fill="url(#pr-bg-grad)" stroke="url(#pr-bevel-grad)" strokeWidth="5" />
          <path d="M 6,30 C 30,10 80,4 122,4 L 122,16 C 80,16 30,22 6,42 Z" fill="url(#pr-shine)" pointerEvents="none" />
          <text x="65" y="82" fill="#150025" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="-2">Pr</text>
          <text x="63" y="80" fill="#ea3dff" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="52" textAnchor="middle" letterSpacing="-2">Pr</text>
        </svg>
      ),
      svgBack: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="back-glow-pr" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5dd62c" />
              <stop offset="100%" stopColor="#ea3dff" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="120" height="120" rx="24" fill="#141414" stroke="url(#back-glow-pr)" strokeWidth="4" />
          <circle cx="64" cy="64" r="36" fill="none" stroke="#222" strokeWidth="2" strokeDasharray="4 8" />
          <circle cx="64" cy="64" r="44" fill="none" stroke="#333" strokeWidth="1" />
          <text x="63" y="80" fill="#5dd62c" fontFamily="Inter, system-ui, sans-serif" fontWeight="900" fontSize="46" textAnchor="middle" letterSpacing="-2" style={{ filter: 'drop-shadow(0 0 10px #5dd62c)' }}>Pr</text>
        </svg>
      )
    },
    {
      name: 'Canva',
      id: 'canva',
      delay: 2.0,
      duration: 6,
      className: 'bottom-[16%] right-[6%] sm:right-[10%] md:right-[12%] lg:right-[14%]',
      svgFront: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="canva-grad-front-bevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f0ff" />
              <stop offset="50%" stopColor="#7d2ae8" />
              <stop offset="100%" stopColor="#ff007f" />
            </linearGradient>
            <radialGradient id="canva-3d-sphere" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#3bf2f9" />
              <stop offset="40%" stopColor="#00c4cc" />
              <stop offset="85%" stopColor="#5c15c0" />
              <stop offset="100%" stopColor="#300170" />
            </radialGradient>
            <linearGradient id="canva-shine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="64" cy="68" r="58" fill="#1b0040" />
          <circle cx="64" cy="64" r="58" fill="url(#canva-3d-sphere)" stroke="url(#canva-grad-front-bevel)" strokeWidth="5" />
          <circle cx="64" cy="64" r="55" fill="url(#canva-shine)" opacity="0.3" pointerEvents="none" />
          <path d="M78 47 C75 42, 69 38, 62 38 C49 38, 38 49, 38 64 C38 79, 49 90, 62 90 C69 90, 75 86, 78 81 C80 78, 77 76, 75 77 C71 80, 67 82, 62 82 C53 82, 46 73, 46 64 C46 55, 53 46, 62 46 C67 46, 71 48, 75 51 C77 52, 80 50, 78 47 Z" fill="#200050" opacity="0.5" transform="translate(1, 2)" />
          <path d="M78 47 C75 42, 69 38, 62 38 C49 38, 38 49, 38 64 C38 79, 49 90, 62 90 C69 90, 75 86, 78 81 C80 78, 77 76, 75 77 C71 80, 67 82, 62 82 C53 82, 46 73, 46 64 C46 55, 53 46, 62 46 C67 46, 71 48, 75 51 C77 52, 80 50, 78 47 Z" fill="#ffffff" />
        </svg>
      ),
      svgBack: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="back-glow-canva" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5dd62c" />
              <stop offset="100%" stopColor="#00c4cc" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="120" height="120" rx="24" fill="#141414" stroke="url(#back-glow-canva)" strokeWidth="4" />
          <circle cx="64" cy="64" r="36" fill="none" stroke="#222" strokeWidth="2" strokeDasharray="4 8" />
          <circle cx="64" cy="64" r="44" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M78 47 C75 42, 69 38, 62 38 C49 38, 38 49, 38 64 C38 79, 49 90, 62 90 C69 90, 75 86, 78 81 C80 78, 77 76, 75 77 C71 80, 67 82, 62 82 C53 82, 46 73, 46 64 C46 55, 53 46, 62 46 C67 46, 71 48, 75 51 C77 52, 80 50, 78 47 Z" fill="#5dd62c" style={{ filter: 'drop-shadow(0 0 10px #5dd62c)' }} />
        </svg>
      )
    },
    {
      name: 'CapCut',
      id: 'capcut',
      delay: 2.8,
      duration: 8.5,
      className: 'top-[10%] left-[10%] sm:left-[14%] md:left-[22%] lg:left-[26%]',
      svgFront: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cc-grad-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f5ff" />
              <stop offset="100%" stopColor="#008ba3" />
            </linearGradient>
            <linearGradient id="cc-grad-red" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2c55" />
              <stop offset="100%" stopColor="#9a001b" />
            </linearGradient>
            <linearGradient id="cc-bevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#444444" />
              <stop offset="100%" stopColor="#111111" />
            </linearGradient>
            <linearGradient id="cc-shine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="4" y="8" width="120" height="116" rx="24" fill="#050505" />
          <rect x="4" y="4" width="120" height="116" rx="24" fill="#141414" stroke="url(#cc-bevel)" strokeWidth="5" />
          <path d="M 6,30 C 30,10 80,4 122,4 L 122,16 C 80,16 30,22 6,42 Z" fill="url(#cc-shine)" pointerEvents="none" />
          <g transform="translate(16, 14)">
            <path d="M 42,26 L 22,46 L 42,66 L 62,46 Z" fill="#000" opacity="0.4" transform="translate(2, 4)" />
            <path d="M 58,34 L 78,54 L 58,74 L 38,54 Z" fill="#000" opacity="0.4" transform="translate(2, 4)" />
            <path d="M 40,24 L 20,44 L 40,64 L 60,44 Z" fill="url(#cc-grad-cyan)" />
            <path d="M 56,32 L 76,52 L 56,72 L 36,52 Z" fill="url(#cc-grad-red)" />
            <path d="M 46,40 L 54,46 L 46,52 Z" fill="#000" opacity="0.3" transform="translate(1, 2)" />
            <path d="M 45,39 L 53,45 L 45,51 Z" fill="#FFFFFF" />
          </g>
        </svg>
      ),
      svgBack: (
        <svg viewBox="0 0 128 128" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="back-glow-cc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5dd62c" />
              <stop offset="100%" stopColor="#00f5ff" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="120" height="120" rx="24" fill="#141414" stroke="url(#back-glow-cc)" strokeWidth="4" />
          <circle cx="64" cy="64" r="36" fill="none" stroke="#222" strokeWidth="2" strokeDasharray="4 8" />
          <circle cx="64" cy="64" r="44" fill="none" stroke="#333" strokeWidth="1" />
          <g transform="translate(16, 16)" style={{ filter: 'drop-shadow(0 0 8px #5dd62c)' }}>
            <path d="M 40,24 L 20,44 L 40,64 L 60,44 Z" fill="none" stroke="#5dd62c" strokeWidth="3" />
            <path d="M 56,32 L 76,52 L 56,72 L 36,52 Z" fill="none" stroke="#5dd62c" strokeWidth="3" />
            <path d="M 44,38 L 52,44 L 44,50 Z" fill="#5dd62c" />
          </g>
        </svg>
      )
    }
  ];

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center justify-center bg-[#0F0F0F] pt-32 pb-20 overflow-hidden"
    >
      {/* Background Decorative Gradients & Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-[#5DD62C]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#337418]/5 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Clean Grid Overlay */}
      <div 
         className="absolute inset-0 bg-[linear-gradient(to_right,#141414_1px,transparent_1px),linear-gradient(to_bottom,#141414_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" 
      />

      {/* Floating Software Icons with 3D Double-Sided Hover Flip */}
      {floatingSoftwareIcons.map((icon) => (
        <motion.div
          key={icon.id}
          className={`absolute pointer-events-auto z-20 w-11 h-11 sm:w-13 sm:h-13 md:w-15 md:h-15 lg:w-[72px] lg:h-[72px] select-none cursor-pointer ${icon.className}`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -14, 0],
            x: [0, 6, 0],
          }}
          transition={{
            // Smooth entrance
            opacity: { duration: 0.8, delay: icon.delay },
            scale: { duration: 0.8, delay: icon.delay },
            // Fluid asynchronous float path
            y: {
              duration: icon.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: icon.delay,
            },
            x: {
              duration: icon.duration * 1.3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: icon.delay,
            }
          }}
          title={icon.name}
        >
          {/* 3D viewport container */}
          <div className="w-full h-full relative" style={{ perspective: 1000 }}>
            {/* Flip controller with hardware acceleration and realistic shadow + soft neon green glow */}
            <motion.div
              className="w-full h-full relative rounded-2xl"
              style={{ transformStyle: 'preserve-3d' }}
              whileHover={{
                rotateY: 180,
                y: -10,
                scale: 1.2,
                filter: 'drop-shadow(0 12px 20px rgba(93, 214, 44, 0.45)) drop-shadow(0 15px 35px rgba(0, 0, 0, 0.65))',
              }}
              transition={{
                type: 'spring',
                stiffness: 150,
                damping: 12, // slightly lower damping to give a premium subtle bounce/spring back effect
              }}
            >
              {/* Front Face */}
              <div
                className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden"
                style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
              >
                {icon.svgFront}
              </div>

              {/* Back Face */}
              <div
                className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                {icon.svgBack}
              </div>
            </motion.div>
          </div>
        </motion.div>
      ))}

      <div className="max-w-4xl mx-auto px-6 md:px-12 w-full relative z-10 text-center flex flex-col items-center justify-center">
        {/* Brand Name / Logo Mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5DD62C]/20 to-[#337418]/10 border border-[#5DD62C]/30 flex items-center justify-center text-xl font-black text-[#5DD62C] mb-8 font-mono shadow-lg shadow-[#5DD62C]/5"
        >
          Z
        </motion.div>

        {/* Main Title / Brand name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-6xl sm:text-7xl md:text-8xl font-black text-[#F8F8F8] leading-tight tracking-tight mb-6 font-heading"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5DD62C] via-[#9FF075] to-[#5DD62C]">
            ZinFX
          </span>
        </motion.h1>

        {/* Short Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed font-sans"
        >
          {hero.subtitle || "Handcrafting conversion-focused YouTube thumbnails, premium social media layouts, and high-energy custom graphics that command absolute attention."}
        </motion.p>

        {/* View Portfolio Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex justify-center"
        >
          <button
            onClick={() => onNavigate('portfolio')}
            className="px-8 py-4 rounded-xl bg-[#5DD62C] hover:bg-[#5DD62C]/90 text-[#0F0F0F] font-bold text-base transition-all duration-300 shadow-lg shadow-[#5DD62C]/10 hover:shadow-[#5DD62C]/25 hover:scale-[1.02] flex items-center gap-2 group"
            id="hero-view-portfolio-btn"
          >
            <span>View Portfolio</span>
            <LucideIcon name="ChevronRight" size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
