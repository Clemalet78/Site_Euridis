import { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronRight, ChevronLeft } from 'lucide-react';
import { Badge } from './Badge';
import { ASSETS } from '../constants/assets';

interface TimelineProps {
  filteredTimeline: any[];
  selectedNode: any;
  setSelectedNode: (node: any) => void;
  activePhase: string;
  setActivePhase: (phase: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const Timeline = ({ 
  filteredTimeline, 
  selectedNode, 
  setSelectedNode, 
  activePhase, 
  setActivePhase, 
  searchTerm, 
  setSearchTerm 
}: TimelineProps) => {
  const timelineRef = useRef<HTMLDivElement>(null);

  return (
    <section id="timeline" className="py-24 bg-white/2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-black tracking-tight">Timeline Interactive 2025–2056</h2>
            <p className="text-[var(--muted)] max-w-2xl">
              Jalons structurés par phases : montée en responsabilité, leadership EMEA, programmes structurants, puis gouvernance/mentorat.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]" />
              <input 
                type="text" 
                placeholder="Rechercher un jalon..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11 pr-4 py-3 rounded-xl glass-card border-white/10 text-sm focus:border-cyan-500/50 outline-none w-64"
              />
            </div>
          </div>
        </div>

        <div className="glass-card p-8 space-y-8">
          {/* Phase Filters */}
          <div className="flex flex-wrap gap-2">
            {['all', 'build', 'scale', 'exec', 'govern'].map(phase => (
              <button
                key={phase}
                onClick={() => setActivePhase(phase)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                  activePhase === phase 
                    ? 'bg-blue-500/10 border-blue-500/40 text-blue-400' 
                    : 'bg-white/5 border-white/10 text-[var(--muted)] hover:bg-white/10'
                }`}
              >
                {phase === 'all' ? 'Tout' : phase}
              </button>
            ))}
          </div>

          {/* Horizontal Scroll Timeline */}
          <div className="relative group">
            <div 
              ref={timelineRef}
              className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
            >
              {filteredTimeline.map((node) => (
                <motion.button
                  key={node.year}
                  id={`node-${node.year}`}
                  layout
                  onClick={() => setSelectedNode(node)}
                  className={`flex-shrink-0 w-80 snap-start p-6 rounded-3xl border transition-all text-left group/node ${
                    selectedNode.year === node.year
                      ? 'bg-gradient-to-b from-blue-500/10 to-transparent border-blue-500/40'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black tracking-tighter">{node.year}</span>
                    <Badge variant={node.phase === 'exec' ? 'primary' : 'default'}>{node.tag}</Badge>
                  </div>
                  <h3 className="font-bold text-sm mb-3 line-clamp-2 leading-snug">{node.role}</h3>
                  <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-3">
                    {node.summary}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-400 opacity-0 group-hover/node:opacity-100 transition-opacity">
                    Détails <ChevronRight className="w-3 h-3" />
                  </div>
                </motion.button>
              ))}
            </div>
            
            {/* Scroll Indicators */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 rounded-full glass-card border-white/20 shadow-xl">
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 rounded-full glass-card border-white/20 shadow-xl">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Node Details */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedNode.year}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid md:grid-cols-2 gap-8 pt-8 border-t border-white/10"
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2">{selectedNode.role}</h3>
                  <p className="text-[var(--muted)] leading-relaxed">{selectedNode.long}</p>
                </div>
                <div className="grid gap-3">
                  {selectedNode.bullets.map((bullet: string, i: number) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
                      <span className="text-sm text-[var(--muted)]">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Repères Stratégiques</h4>
                  <div className="grid gap-3">
                    {Object.entries(selectedNode.kv).map(([k, v]: [string, any]) => (
                      <div key={k} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <span className="text-xs text-[var(--muted)]">{k}</span>
                        <span className="text-xs font-bold">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Contextual Image for 2036 or other key years */}
                {selectedNode.year === 2036 && (
                  <div className="rounded-3xl overflow-hidden aspect-video relative group">
                    <img 
                      src={ASSETS.campus3ds} 
                      alt="3DS Paris Campus" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <span className="text-xs font-bold uppercase tracking-widest">3DS Paris Campus — Vélizy</span>
                    </div>
                  </div>
                )}
                {selectedNode.year === 2033 && (
                  <div className="rounded-3xl overflow-hidden aspect-video relative group">
                    <img 
                      src={ASSETS.meetingImage} 
                      alt="Leadership Context" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <span className="text-xs font-bold uppercase tracking-widest">Leadership Stratégique Paris</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
