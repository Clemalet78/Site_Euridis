/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { timelineData, dealsData } from './constants/data';
import { ASSETS } from './constants/assets';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { Deals } from './components/Deals';
import { Approche } from './components/Approche';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { DealModal } from './components/DealModal';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activePhase, setActivePhase] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNode, setSelectedNode] = useState(timelineData[5]); // Default to 2036
  const [selectedDeal, setSelectedDeal] = useState<any>(null);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      if (!isMuted) {
        audioRef.current.play().catch(() => {
          setIsMuted(true);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMuted]);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const filteredTimeline = timelineData.filter(item => {
    const phaseMatch = activePhase === 'all' || item.phase === activePhase;
    const searchMatch = !searchTerm || 
      item.role.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.year.toString().includes(searchTerm);
    return phaseMatch && searchMatch;
  });

  const scrollToYear = (year: number) => {
    const node = timelineData.find(n => n.year === year);
    if (node) {
      setSelectedNode(node);
      const el = document.getElementById(`node-${year}`);
      el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'light' ? 'light' : ''}`}>
      <Header 
        theme={theme} 
        setTheme={setTheme} 
        isMuted={isMuted} 
        setIsMuted={setIsMuted} 
      />

      <main>
        <Hero scrollToYear={scrollToYear} />
        
        <Timeline 
          filteredTimeline={filteredTimeline}
          selectedNode={selectedNode}
          setSelectedNode={setSelectedNode}
          activePhase={activePhase}
          setActivePhase={setActivePhase}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <Deals 
          dealsData={dealsData} 
          setSelectedDeal={setSelectedDeal} 
        />

        <Approche />
        
        <Contact />
      </main>

      <Footer />

      <DealModal 
        selectedDeal={selectedDeal} 
        setSelectedDeal={setSelectedDeal} 
      />

      <audio 
        ref={audioRef}
        src={ASSETS.backgroundMusic}
        loop
      />
    </div>
  );
}
