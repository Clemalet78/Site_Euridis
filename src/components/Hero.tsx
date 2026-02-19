import { motion } from 'motion/react';
import { ChevronRight, Users, TrendingUp, Linkedin } from 'lucide-react';
import { ASSETS } from '../constants/assets';

interface HeroProps {
  scrollToYear: (year: number) => void;
}

export const Hero = ({ scrollToYear }: HeroProps) => {
  return (
    <section className="relative pt-12 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card text-xs font-bold tracking-widest uppercase text-[var(--muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              Trajectoire Exécutive • Aerospace & Defense • EMEA
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] text-balance">
              Vendre la confiance, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3b82f6] to-[#60a5fa]">
                industrialiser l’IA.
              </span>
            </h1>

            <p className="text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
              Cette landing page présente un parcours projeté <b>2025–2056</b> au sein de <b>Dassault Systèmes</b> : de la performance commerciale à la direction stratégique EMEA, pilotée par l'IA et les jumeaux numériques. 
              Point d’ancrage : <b>2036</b>, Vice-Président des Ventes A&D.
            </p>

            <div className="flex flex-wrap gap-3">
              <div className="px-4 py-3 rounded-2xl glass-card flex items-center gap-3">
                <span className="font-black text-xl">2036</span>
                <span className="text-xs text-[var(--muted)] uppercase font-bold tracking-wider">VP Sales EMEA</span>
              </div>
              <div className="px-4 py-3 rounded-2xl glass-card flex items-center gap-3">
                <Users className="w-5 h-5 text-[#7c5cff]" />
                <span className="text-xs text-[var(--muted)] uppercase font-bold tracking-wider">25 Leaders</span>
              </div>
              <div className="px-4 py-3 rounded-2xl glass-card flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-[#6ae4ff]" />
                <span className="text-xs text-[var(--muted)] uppercase font-bold tracking-wider">Deals 100M€+</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button onClick={() => scrollToYear(2036)} className="btn-primary flex items-center gap-2">
                Objectif 2036 <ChevronRight className="w-4 h-4" />
              </button>
              <a 
                href="https://www.linkedin.com/in/clementmalet/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-2 border-blue-500/30 hover:border-blue-500/60 text-blue-400"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href="#timeline" className="btn-secondary">Explorer la Timeline</a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/10 aspect-[4/5] group">
              <img 
                src={ASSETS.heroImage} 
                alt="Clément MALET Vision" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8 right-8 p-6 glass-card border-white/20">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                    <img src={ASSETS.logo3dsAlt} alt="3DS" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest">Vision 3DEXPERIENCE 2036</span>
                </div>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  "Le défi n°1 : vendre la confiance dans des IA génératives et autonomes intégrées à la plateforme 3DEXPERIENCE."
                </p>
              </div>
            </div>
            
            {/* Floating Metrics */}
            <div className="absolute -right-6 top-1/4 glass-card p-4 shadow-xl hidden xl:block">
              <div className="text-2xl font-black text-emerald-400">60%</div>
              <div className="text-[10px] font-bold uppercase text-[var(--muted)]">Mobilité EMEA</div>
            </div>
            <div className="absolute -left-6 bottom-1/4 glass-card p-4 shadow-xl hidden xl:block">
              <div className="text-2xl font-black text-purple-400">3×</div>
              <div className="text-[10px] font-bold uppercase text-[var(--muted)]">Complexité Industrielle</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
