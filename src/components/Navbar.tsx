import React, { useState, useEffect } from 'react';
import { Sparkles, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { getAudioEnabled, setAudioEnabled, playHoverChime } from '../utils/audio';

interface NavbarProps {
  onOpenLiveDemo: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenLiveDemo, activeSection }) => {
  const [audioActive, setAudioActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const nextState = !audioActive;
    setAudioActive(nextState);
    setAudioEnabled(nextState);
  };

  const navItems = [
    { label: 'Overview', href: '#enter' },
    { label: 'Problem', href: '#fragments' },
    { label: 'Emergence', href: '#emergence' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Intelligence', href: '#intelligence' },
    { label: 'Voice', href: '#voice' },
    { label: 'Connection', href: '#connection' },
    { label: 'Ecosystem', href: '#ecosystem' },
    { label: 'Architecture', href: '#technology' },
    { label: 'Creators', href: '#creators' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3.5 transition-all duration-500">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-5 py-3 rounded-full transition-all duration-300 ${
          isScrolled
            ? 'glass-panel shadow-[0_12px_30px_rgba(128,102,217,0.08)] border-white/80'
            : 'bg-white/40 backdrop-blur-md border border-white/60'
        }`}
      >
        {/* Brand Mark */}
        <a
          href="#enter"
          className="flex items-center gap-2.5 group"
          onMouseEnter={playHoverChime}
        >
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-[#8066D9] via-[#C7B9F2] to-[#B9E8FF] p-0.5 shadow-sm shadow-purple-300/40 transition-transform group-hover:scale-105">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-[#8066D9] to-[#9EDBFF] animate-pulse" />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-display font-bold text-sm tracking-wide text-[#24213A] group-hover:text-[#6247B5] transition-colors">
              CLARA
            </span>
            <span className="font-mono text-[9px] tracking-wider text-[#9692AA] uppercase -mt-0.5">
              Institutional AI
            </span>
          </div>
        </a>

        {/* Narrative Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F5F3FC]/70 px-3 py-1 rounded-full border border-[#E7E0FA]/80">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={playHoverChime}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-white text-[#49358F] shadow-sm font-semibold'
                    : 'text-[#65627A] hover:text-[#24213A] hover:bg-white/50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Audio Chime Toggle */}
          <button
            onClick={toggleAudio}
            onMouseEnter={playHoverChime}
            title={audioActive ? 'Mute ambient sound' : 'Enable ambient sound'}
            className={`p-2 rounded-full border transition-all ${
              audioActive
                ? 'bg-[#E7E0FA] border-[#8066D9]/40 text-[#49358F]'
                : 'bg-white/60 border-[#E7E0FA] text-[#9692AA] hover:text-[#24213A]'
            }`}
          >
            {audioActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Enter CLARA Live CTA */}
          <button
            onClick={onOpenLiveDemo}
            onMouseEnter={playHoverChime}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#7254C7] via-[#8066D9] to-[#9EDBFF] hover:from-[#6247B5] hover:to-[#8066D9] shadow-md shadow-purple-500/15 hover:shadow-purple-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#DDF5FF]" />
            <span>Enter CLARA</span>
            <ArrowRight className="w-3.5 h-3.5 text-white/80" />
          </button>
        </div>
      </div>
    </header>
  );
};
