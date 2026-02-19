import { motion } from 'motion/react';
import { Badge } from './Badge';

interface DealsProps {
  dealsData: any[];
  setSelectedDeal: (deal: any) => void;
}

export const Deals = ({ dealsData, setSelectedDeal }: DealsProps) => {
  return (
    <section id="deals" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 space-y-4">
          <h2 className="text-4xl font-black tracking-tight">Deals Majeurs</h2>
          <p className="text-[var(--muted)] max-w-2xl">
            Une sélection de “deals signatures” illustrant la vente complexe et la capacité à industrialiser la confiance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {dealsData.map(deal => (
            <motion.div 
              key={deal.id}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedDeal(deal)}
              className="glass-card p-6 cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150" />
              
              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between">
                  <Badge variant="warning">{deal.amount}</Badge>
                  <span className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-widest">{deal.era}</span>
                </div>
                <h3 className="font-bold text-lg leading-tight group-hover:text-blue-400 transition-colors">{deal.title}</h3>
                <p className="text-sm text-[var(--muted)] line-clamp-3 leading-relaxed">
                  {deal.teaser}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {deal.badges.slice(0, 2).map((b: string) => (
                    <span key={b} className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/5 border border-white/10">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
