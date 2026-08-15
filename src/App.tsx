import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ClaraHero } from './components/ClaraHero';
import { InformationUniverse } from './components/InformationUniverse';
import { ClaraEmergence } from './components/ClaraEmergence';
import { CapabilityExperience } from './components/CapabilityExperience';
import { KnowledgeField } from './components/KnowledgeField';
import { VoiceExperience } from './components/VoiceExperience';
import { HumanConnection } from './components/HumanConnection';
import { AppointmentJourney } from './components/AppointmentJourney';
import { InstitutionUniverse } from './components/InstitutionUniverse';
import { TechnologyDepth } from './components/TechnologyDepth';
import { Vision } from './components/Vision';
import { Creators } from './components/Creators';
import { EnterClara } from './components/EnterClara';
import { LiveReceptionistModal } from './components/LiveReceptionistModal';

export default function App() {
  const [isLiveDemoOpen, setIsLiveDemoOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('enter');

  useEffect(() => {
    const sections = [
      'enter',
      'fragments',
      'emergence',
      'capabilities',
      'intelligence',
      'voice',
      'connection',
      'appointments',
      'ecosystem',
      'technology',
      'vision',
      'creators',
      'enter-clara',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9FF] text-[#24213A] selection:bg-[#D8CDF7] selection:text-[#49358F] relative">
      {/* Frosted Glass Navigation Header */}
      <Navbar
        onOpenLiveDemo={() => setIsLiveDemoOpen(true)}
        activeSection={activeSection}
      />

      <main>
        {/* Scene 01: Hero — Enter CLARA / Overview */}
        <ClaraHero
          onOpenLiveDemo={() => setIsLiveDemoOpen(true)}
        />

        {/* Scene 02 & 03: The Problem & Scattered Information Fragments */}
        <InformationUniverse />

        {/* Scene 04: CLARA Emerges / The Convergence */}
        <ClaraEmergence />

        {/* Scene 05: Living Constellation of Capabilities */}
        <CapabilityExperience />

        {/* Scene 06: How CLARA Thinks & RAG Knowledge Field */}
        <KnowledgeField />

        {/* Scene 07: Voice Experience */}
        <VoiceExperience />

        {/* Scene 08: Human Connection */}
        <HumanConnection />

        {/* Scene 09: Appointment Journey */}
        <AppointmentJourney />

        {/* Scene 10: Institution Ecosystem */}
        <InstitutionUniverse />

        {/* Scene 11: Technology Depth — 8-Layer Stack */}
        <TechnologyDepth />

        {/* Scene 12: The Vision — An Institution That Can Talk Back */}
        <Vision />

        {/* Scene 13: Creators — Behind CLARA */}
        <Creators />
      </main>

      {/* Scene 14: Final Interaction & Enter CLARA Footer */}
      <EnterClara onOpenLiveDemo={() => setIsLiveDemoOpen(true)} />

      {/* Interactive Live Receptionist Console Modal */}
      <LiveReceptionistModal
        isOpen={isLiveDemoOpen}
        onClose={() => setIsLiveDemoOpen(false)}
      />
    </div>
  );
}


