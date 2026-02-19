import { Globe, Mail, ChevronRight } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <Globe className="w-full h-full text-blue-500" />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 relative z-10">
            <div className="space-y-8">
              <h2 className="text-4xl font-black tracking-tight">Entrer en relation.</h2>
              <p className="text-[var(--muted)] leading-relaxed">
                Pour discuter d’un programme industriel, d’un partenariat, ou d’un sujet de transformation (jumeaux numériques, gouvernance IA, vente complexe).
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <span>contact@clementmalet.vision</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-purple-400" />
                  </div>
                  <span>Vélizy-Villacoublay (HQ) • EMEA</span>
                </div>
              </div>
            </div>

            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Nom</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl glass-card border-white/10 outline-none focus:border-blue-500/50" placeholder="Votre nom" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl glass-card border-white/10 outline-none focus:border-blue-500/50" placeholder="vous@entreprise.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Message</label>
                <textarea className="w-full px-4 py-3 rounded-xl glass-card border-white/10 outline-none focus:border-blue-500/50 min-h-[120px]" placeholder="Contexte, objectifs, échéance..." />
              </div>
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                Envoyer le message <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
