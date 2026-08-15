import React from 'react';
import { motion } from 'motion/react';
import { ClaraCoreCanvas } from './ClaraCoreCanvas';
import { Sparkles, ArrowDown, ArrowRight } from 'lucide-react';
import { playHoverChime } from '../utils/audio';

interface ClaraHeroProps {
  onOpenLiveDemo: () => void;
}

export const ClaraHero: React.FC<ClaraHeroProps> = ({
  onOpenLiveDemo,
}) => {
  return (
    <section
      id="enter"
      className="relative min-h-screen flex flex-col justify-between items-center pt-28 pb-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF9FF] via-[#F5F3FC] to-[#EFEDFA] overflow-hidden"
    >
      {/* Soft Aurora Light Fields */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-[#D8CDF7]/35 via-[#B9E8FF]/30 to-[#F1D9FA]/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-[#E7E0FA]/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle fine dot matrix pattern */}
      <div className="absolute inset-0 bg-dot-fine opacity-50 pointer-events-none" />

      {/* Top Breadcrumb & Status */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-center gap-3 mb-4"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-xs font-mono text-[#6247B5] shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#8066D9] animate-pulse" />
          <span className="tracking-widest uppercase text-[11px] font-semibold">
            Conversational Institutional Intelligence
          </span>
        </div>
      </motion.div>

      {/* Central Visual Nexus: Radiant Living CLARA Orb */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto my-auto w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6"
        >
          <ClaraCoreCanvas size={310} mode="radiant" intensity={1.15} />
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#24213A] mb-3"
        >
          MEET <span className="text-gradient-violet">CLARA</span>
        </motion.h1>

        {/* Poetic Subheading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-2xl sm:text-4xl md:text-5xl font-light text-[#49358F] tracking-tight mb-6"
        >
          An institution that can <span className="font-semibold italic">talk back.</span>
        </motion.h2>

        {/* Minimalist Overview Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-[#65627A] font-normal max-w-xl mx-auto leading-relaxed mb-8"
        >
          A luminous layer of conversational intelligence connecting students, faculty, visitors,
          and campus knowledge through natural, effortless dialogue.
        </motion.p>

        {/* Hero Action Controls */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
        >
          {/* Primary Live Receptionist Console */}
          <button
            onClick={onOpenLiveDemo}
            onMouseEnter={playHoverChime}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#7254C7] via-[#8066D9] to-[#9EDBFF] hover:from-[#6247B5] hover:to-[#8066D9] shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-98 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#DDF5FF]" />
            <span>Enter CLARA Experience</span>
          </button>

          {/* Explore Narrative */}
          <a
            href="#fragments"
            onMouseEnter={playHoverChime}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full font-medium text-sm text-[#49358F] glass-panel hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 border border-[#E7E0FA]"
          >
            <span>Explore Overview</span>
            <ArrowRight className="w-4 h-4 text-[#8066D9]" />
          </a>
        </motion.div>
      </div>

      {/* Bottom Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="relative z-10 flex flex-col items-center gap-2 text-xs font-mono text-[#9692AA]"
      >
        <span className="tracking-widest uppercase text-[10px]">SCROLL TO EXPLORE</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#8066D9]" />
        </motion.div>
      </motion.div>
    </section>
  );
};
