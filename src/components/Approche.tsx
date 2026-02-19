import { Globe, Cpu, Target, ChevronRight } from 'lucide-react';
import { ASSETS } from '../constants/assets';

export const Approche = () => {
  return (
    <section id="approche" className="py-24 bg-white/2 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover"
        >
          <source src={ASSETS.techVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)] via-transparent to-[var(--bg)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none">
              L'Approche <br />
              <span className="text-blue-400">Holodeck 2036.</span>
            </h2>
            <p className="text-lg text-[var(--muted)] leading-relaxed">
              De la maîtrise techno à la finesse politique : une méthode orientée preuve, adoption et gouvernance multi-parties prenantes.
            </p>
            
            <div className="grid gap-6">
              {[
                { icon: <Globe />, title: "Holodeck de pilotage", desc: "Réunions en hologrammes interactifs : pipeline, modèles 3D, scénarios “what-if”." },
                { icon: <Cpu />, title: "Sales Oracle (IA)", desc: "Analyse de signaux faibles, cartographie d’influence et next best actions." },
                { icon: <Target />, title: "BCI Légère", desc: "Accès instantané à données critiques sans rompre le contact en discussion." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 rounded-3xl glass-card border-white/20">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-[var(--muted)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 space-y-8 border-white/20">
            <h3 className="text-2xl font-bold">Principes Directeurs</h3>
            <ul className="space-y-6">
              {[
                { t: "Vendre la confiance", d: "Explicabilité, gouvernance, preuves d’adoption, protocoles de décision." },
                { t: "Ne pas survendre", d: "Traduire la complexité (IA neuro-symbolique, quantum…) en impacts opérationnels." },
                { t: "Transformation Stratégique", d: "Coalition interne + coalition client, avec jalons et responsabilités." },
                { t: "Mentorat Actif", d: "Former la prochaine génération à l’équilibre tech/politique/exécution." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-1">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">{item.t}</h5>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">{item.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
