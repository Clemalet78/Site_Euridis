import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Badge } from './Badge';

interface DealModalProps {
  selectedDeal: any;
  setSelectedDeal: (deal: any) => void;
}

export const DealModal = ({ selectedDeal, setSelectedDeal }: DealModalProps) => {
  return (
    <AnimatePresence>
      {selectedDeal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDeal(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl glass-card border-white/20 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="space-y-1">
                <h3 className="text-xl font-bold">{selectedDeal.title}</h3>
                <div className="flex items-center gap-3">
                  <Badge variant="warning">{selectedDeal.amount}</Badge>
                  <span className="text-xs text-[var(--muted)] uppercase font-bold tracking-widest">{selectedDeal.era}</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedDeal(null)}
                className="p-2 rounded-xl hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 overflow-y-auto max-h-[70vh]">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400">Résumé du Programme</h4>
                    <p className="text-[var(--muted)] leading-relaxed">{selectedDeal.summary}</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-blue-400">Piliers d'Exécution</h4>
                    <ul className="space-y-3">
                      {selectedDeal.bullets.map((b: string, i: number) => (
                        <li key={i} className="flex gap-3 text-sm text-[var(--muted)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-purple-400">Gouvernance & Risques</h4>
                    <ul className="space-y-3">
                      {selectedDeal.governance.map((g: string, i: number) => (
                        <li key={i} className="flex gap-3 text-sm text-[var(--muted)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400">Impacts & Résultats</h4>
                    <ul className="space-y-3">
                      {selectedDeal.outcomes.map((o: string, i: number) => (
                        <li key={i} className="flex gap-3 text-sm text-[var(--muted)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-white/10 flex justify-end">
              <button onClick={() => setSelectedDeal(null)} className="btn-secondary">
                Fermer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
