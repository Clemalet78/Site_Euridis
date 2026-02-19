/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Moon, 
  Sun, 
  ChevronRight, 
  ChevronLeft, 
  Search, 
  Target, 
  Shield, 
  Rocket, 
  Cpu, 
  Globe, 
  Users, 
  TrendingUp, 
  Mail,
  ExternalLink,
  X,
  Volume2,
  VolumeX,
  Linkedin
} from 'lucide-react';

// --- Data ---
const timelineData = [
  {
    year: 2025,
    phase: "build",
    tag: "Construction",
    role: "Directeur Commercial — A&D (France) | Accélération",
    summary: "Structuration du portefeuille A&D, standardisation de la vente complexe et création d’un playbook “value & trust”.",
    bullets: [
      "Cadencement pipeline + gouvernance opportunités",
      "Montée en compétence avant-vente (3D / simulation / IA)",
      "Premiers deals multi-sites (industrie critique)"
    ],
    kv: {
      "Périmètre": "France • comptes stratégiques",
      "Interlocuteurs": "Direction industrielle, DSI, programmes",
      "Artefacts": "Playbook, matrice risques, kit ROI",
      "Compétence pivot": "Vente de transformation"
    },
    long: "Objectif : passer d’une excellence individuelle à une mécanique d’équipe réplicable. Priorité à la preuve, à l’adoption et à la gouvernance."
  },
  {
    year: 2027,
    phase: "build",
    tag: "Construction",
    role: "Head of Sales — Europe du Sud | Expansion",
    summary: "Extension du modèle à plusieurs pays, synchronisation des cycles de décision, et industrialisation du “deal review”.",
    bullets: [
      "Coalitions internes : produit, legal, delivery",
      "Modélisation des parcours d’adoption client",
      "Montée des deals pluriannuels"
    ],
    kv: {
      "Périmètre": "Europe du Sud",
      "Interlocuteurs": "DG BU, achats, direction programmes",
      "Artefacts": "Deal reviews, scorecards, gouvernance",
      "Compétence pivot": "Orchestration"
    },
    long: "La complexité augmente : plus de parties prenantes, plus de dépendances delivery, plus d’enjeux politiques. La discipline de gouvernance devient un avantage concurrentiel."
  },
  {
    year: 2029,
    phase: "scale",
    tag: "Échelle",
    role: "Directeur Régional — A&D EMEA (Segment) | Montée en gamme",
    summary: "Accès au niveau CxO sur les comptes clés et premiers schémas de co-investissement (transformation totale).",
    bullets: [
      "Interlocuteurs : COMEX, directions souveraineté",
      "Propositions : jumeaux numériques + supply chain",
      "Structuration d’un réseau partenaires"
    ],
    kv: {
      "Périmètre": "EMEA • segment A&D",
      "Interlocuteurs": "CEO/COO, ministères, consortiums",
      "Artefacts": "Business case multi-parties",
      "Compétence pivot": "Influence"
    },
    long: "On quitte la “vente de solutions” pour entrer dans la “vente de trajectoires”. Le discours doit intégrer souveraineté, conformité et résilience."
  },
  {
    year: 2031,
    phase: "scale",
    tag: "Échelle",
    role: "Senior Director — Strategic Programs | Deals multi-axes",
    summary: "Pilotage d’un portefeuille de programmes, arbitrage entre innovation, risques, delivery, et valeur client.",
    bullets: [
      "Architecture d’offres pluriannuelles",
      "Gestion des risques techno (IA avancée, intégrations)",
      "Coordination delivery / adoption"
    ],
    kv: {
      "Périmètre": "Programmes stratégiques",
      "Interlocuteurs": "Program Boards, procurement, legal",
      "Artefacts": "Roadmap adoption, SLA, gouvernance IA",
      "Compétence pivot": "Exécution à grande échelle"
    },
    long: "Le succès est moins lié au pitch qu’au design d’un système : gouvernance, adoption, métriques, et mécanismes de confiance."
  },
  {
    year: 2033,
    phase: "exec",
    tag: "Exécutif",
    role: "AVP — Aerospace & Defense EMEA | Leadership",
    summary: "Management de leaders seniors, montée en autorité naturelle, et durcissement de la différenciation face à la concurrence globale.",
    bullets: [
      "Mentorat & développement de leaders",
      "Stratégie : souveraineté, résilience, IA de conception",
      "Négociation : alignement géopolitique"
    ],
    kv: {
      "Périmètre": "EMEA • portefeuille élargi",
      "Interlocuteurs": "CEO, ministères, consortiums",
      "Artefacts": "Narratif stratégique, plan influence",
      "Compétence pivot": "Leadership"
    },
    long: "La transition clé : d’un vendeur d’élite à un leader stratégique. L’autorité repose sur la cohérence : dire juste, livrer juste, et former juste."
  },
  {
    year: 2036,
    phase: "exec",
    tag: "Exécutif",
    role: "Vice-Président des Ventes — Aérospatial & Défense (EMEA) | 2036",
    summary: "Direction d’une équipe de 25 seniors (sales + avant-vente). Vente de Jumeaux Numériques Cognitifs avec deals à centaines de M€.",
    bullets: [
      "Interlocuteurs : CEO, Ministres, consortiums européens",
      "Transformation totale : processus + adoption + gouvernance",
      "Hybridation : HQ + déplacements + métavers d’entreprise"
    ],
    kv: {
      "Équipe": "25 (seniors sales + avant-vente)",
      "Vente": "Cognitive Digital Twins (IA + simulation + supply chain + training)",
      "Pain points": "Complexité techno, confiance IA, temps/ubiquité",
      "Outils": "Holodeck, Sales Oracle, BCI légère"
    },
    long: "Le défi n°1 : vendre la confiance dans des IA autonomes (explicabilité, gouvernance, preuves). Le closing existe toujours — mais à l’échelle géopolitique."
  },
  {
    year: 2039,
    phase: "exec",
    tag: "Exécutif",
    role: "SVP — Global Strategic Accounts (A&D) | Consolidation",
    summary: "Standardisation des frameworks de gouvernance IA sur les top comptes, et extension des programmes multi-pays.",
    bullets: [
      "Gouvernance IA : politiques, audits, décisions",
      "Cadres contractuels : valeur + risques + responsabilité",
      "Renforcement du leadership cross-culturel"
    ],
    kv: {
      "Périmètre": "Global • top comptes",
      "Interlocuteurs": "Boards, autorités, consortiums",
      "Artefacts": "Cadres de confiance, audits, KPI adoption",
      "Compétence pivot": "Gouvernance"
    },
    long: "La vente devient aussi une vente de responsabilité : qui décide quoi, quand, et sur quelles preuves. La confiance s’industrialise."
  },
  {
    year: 2043,
    phase: "govern",
    tag: "Gouvernance",
    role: "Executive Sponsor — Programmes souveraineté | Influence",
    summary: "Rôle de sponsor exécutif sur programmes de souveraineté industrielle, arbitrages et alignements inter-institutions.",
    bullets: [
      "Coalitions multi-acteurs",
      "Gestion de crise & scénarios",
      "Renforcement de la transmission interne"
    ],
    kv: {
      "Périmètre": "Souveraineté • inter-institutions",
      "Interlocuteurs": "Autorités, industries, alliances",
      "Artefacts": "Plans de continuité & scénarios",
      "Compétence pivot": "Influence durable"
    },
    long: "Le levier principal : aligner des horizons de décision différents (politique, industriel, technologique) autour d’un cadre de valeur et de risques partagé."
  },
  {
    year: 2048,
    phase: "govern",
    tag: "Gouvernance",
    role: "Board & Advisory — Industrie critique | Transmission",
    summary: "Appui à la gouvernance, mentorat des top leaders, et transfert de savoir-faire en vente complexe et adoption IA.",
    bullets: [
      "Mentorat structuré (leaders, next-gen)",
      "Comités stratégiques & risques",
      "Conférences & think-tank industriel"
    ],
    kv: {
      "Rôle": "Advisory / Board",
      "Focal": "Risques, adoption, souveraineté",
      "Artefacts": "Frameworks, programmes mentorat",
      "Compétence pivot": "Transmission"
    },
    long: "La performance se mesure à la qualité des systèmes laissés en place : leaders formés, méthodes, gouvernance, et culture de la preuve."
  },
  {
    year: 2056,
    phase: "govern",
    tag: "Gouvernance",
    role: "Portfolio — Gouvernance, mentorat, investissements | 2056",
    summary: "Portefeuille d’activités : gouvernance IA, mentorat exécutif, et soutien à des programmes industriels à fort impact.",
    bullets: [
      "Gouvernance IA & conformité multi-regions",
      "Mentorat C-level et leaders émergents",
      "Programmes A&D : résilience et durabilité"
    ],
    kv: {
      "Position": "Portfolio (board/advisory)",
      "Impact": "Systèmes de confiance + adoption",
      "Transmission": "Méthodes & leaders",
      "Signature": "Clarté, discipline, influence"
    },
    long: "Le fil rouge 2025–2056 : transformer la complexité en confiance opérationnelle — et construire des leaders capables de continuer."
  }
];

const dealsData = [
  {
    id: "D-2036-01",
    title: "Programme « Aviation hydrogène supersonique » — Conception 100% numérique",
    domain: "aero",
    era: "2031-2039",
    amount: "≈ 280–420 M€",
    badges: ["Jumeaux numériques cognitifs", "Co-conception IA", "Certification"],
    teaser: "Deal de transformation totale : design-to-operate, supply chain prédictive, et adoption multi-sites.",
    summary: "Accord pluriannuel structurant pour concevoir, industrialiser et certifier une nouvelle génération d’aéronefs via un jumeau numérique cognitif (simulation + IA + gouvernance).",
    bullets: [
      "Cadrage de la confiance IA (règles, audits, traces de décision)",
      "Co-conception assistée IA + gestion des variantes",
      "Organisation multi-sites et synchronisation des chaînes d’approvisionnement"
    ],
    governance: [
      "Comité de décision multi-parties (industrie, qualité, conformité)",
      "Paliers d’adoption + critères de sortie (go/no-go)",
      "Gestion des risques : sur-promesse techno, intégrations, cybersécurité"
    ],
    outcomes: [
      "Réduction des itérations de design (exemple : cycles plus courts)",
      "Traçabilité renforcée des décisions critiques",
      "Accélération du passage du prototype à l’industrialisation"
    ]
  },
  {
    id: "D-2033-02",
    title: "Consortium européen — Jumeau supply chain & résilience programmes",
    domain: "industrial",
    era: "2031-2039",
    amount: "≈ 160–260 M€",
    badges: ["Supply chain prédictive", "Résilience", "Multi-acteurs"],
    teaser: "Vente au niveau consortium : alignement d’objectifs, de données et de gouvernance.",
    summary: "Contrat structurant visant à prédire risques et ruptures, optimiser les arbitrages et renforcer la résilience sur programmes industriels critiques.",
    bullets: [
      "Cartographie des dépendances (fournisseurs, contraintes, capacité)",
      "Mécanismes de confiance & partage de données",
      "KPI de résilience et scénarios de crise"
    ],
    governance: [
      "Gouvernance data (droits, confidentialité, souveraineté)",
      "Modèle de responsabilité sur décisions assistées IA",
      "Plans de continuité et exercices de crise"
    ],
    outcomes: [
      "Baisse des ruptures non anticipées (exemple : meilleur taux de couverture)",
      "Amélioration des arbitrages capacité/délais/coûts",
      "Décisions plus rapides via scénarios partagés"
    ]
  },
  {
    id: "D-2036-03",
    title: "Défense — Entraînement immersif haptique & simulation opérationnelle",
    domain: "defense",
    era: "2031-2039",
    amount: "≈ 120–200 M€",
    badges: ["Métavers d’entreprise", "Haptique", "Training"],
    teaser: "Adoption forte : valeur démontrée par protocole et performance mesurable.",
    summary: "Programme de formation immersive combinant simulation, haptique et validation de scénarios afin d’augmenter le réalisme et la préparation opérationnelle.",
    bullets: [
      "Scénarios haut réalisme et protocole de validation",
      "Mesure de progression & certification interne",
      "Interopérabilité avec systèmes existants"
    ],
    governance: [
      "Sécurité, confidentialité, souveraineté des environnements",
      "Protocoles d’évaluation et critères d’acceptation",
      "Gestion des risques : biais IA, dérives d’usage"
    ],
    outcomes: [
      "Montée en compétence plus rapide (exemple : trajectoires standardisées)",
      "Réduction des coûts de formation physique (exemple)",
      "Amélioration de la préparation sur cas rares"
    ]
  }
];

const ASSETS = {
  heroImage: "https://res.cloudinary.com/dflwakyyo/image/upload/v1771507770/Gemini_Generated_Image_3m7sia3m7sia3m7s_rrxew2.png",
  travelImage: "https://res.cloudinary.com/dflwakyyo/image/upload/v1771507682/VP_en_Classe_Affaires_hp4zy6.png",
  meetingImage: "https://res.cloudinary.com/dflwakyyo/image/upload/v1771508093/R_union_Strat_gique_Paris_gm1lqv.png",
  techVideo: "https://res.cloudinary.com/dflwakyyo/video/upload/v1771507801/grok-video-2ba6dea3-b888-4c18-ae37-609027e1cd6f_tprd8w.mp4",
  logo3ds: "https://res.cloudinary.com/dflwakyyo/image/upload/v1771510742/3DS_Corp_Logotype_BlueSteel_RGB_udlo8l.png",
  logo3dsAlt: "https://res.cloudinary.com/dflwakyyo/image/upload/v1771510742/images_cakwto.png",
  product3ds: "https://res.cloudinary.com/dflwakyyo/image/upload/v1771510742/md_4c69c324-6064_medzhi.png",
  campus3ds: "https://res.cloudinary.com/dflwakyyo/image/upload/v1771510751/3ds-paris-campus-herobanner_2_f17czf.jpg",
  backgroundMusic: "https://res.cloudinary.com/dflwakyyo/video/upload/v1771512778/AMBForst_Foret_ID_0100__LaSonotheque.fr_bmxzte.wav"
};

// --- Components ---

const Badge = ({ children, variant = "default" }: { children: ReactNode, variant?: string }) => {
  const variants: Record<string, string> = {
    default: "bg-white/5 border-white/10 text-[var(--muted)]",
    primary: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
    warning: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    accent: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
  };
  return (
    <span className={`px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${variants[variant]}`}>
      {children}
    </span>
  );
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activePhase, setActivePhase] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNode, setSelectedNode] = useState(timelineData[5]); // Default to 2036
  const [selectedDeal, setSelectedDeal] = useState<typeof dealsData[0] | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const timelineRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      if (!isMuted) {
        audioRef.current.play().catch(() => {
          // Autoplay might be blocked by browser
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
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg)]/60 border-b border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-1 shadow-lg shadow-blue-500/10">
              <img src={ASSETS.logo3ds} alt="3DS Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight">Clément MALET</span>
              <span className="text-xs text-[var(--muted)] font-medium">Dassault Systèmes • 2025–2056</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['Timeline', 'Deals', 'Approche', 'Contact'].map(item => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-[var(--muted)] hover:text-cyan-400"
              title={isMuted ? "Activer la musique" : "Couper la musique"}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <a href="#contact" className="btn-primary hidden sm:block">
              Entrer en relation
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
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

        {/* Timeline Section */}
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
                        ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400' 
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
                          ? 'bg-gradient-to-b from-cyan-500/10 to-transparent border-cyan-500/40'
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
                      <div className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-cyan-400 opacity-0 group-hover/node:opacity-100 transition-opacity">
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
                      {selectedNode.bullets.map((bullet, i) => (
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
                        {Object.entries(selectedNode.kv).map(([k, v]) => (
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

        {/* Deals Section */}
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
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150" />
                  
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-start justify-between">
                      <Badge variant="warning">{deal.amount}</Badge>
                      <span className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-widest">{deal.era}</span>
                    </div>
                    <h3 className="font-bold text-lg leading-tight group-hover:text-cyan-400 transition-colors">{deal.title}</h3>
                    <p className="text-sm text-[var(--muted)] line-clamp-3 leading-relaxed">
                      {deal.teaser}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {deal.badges.slice(0, 2).map(b => (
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

        {/* Future of Work / Holodeck Section */}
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
                  <span className="text-cyan-400">Holodeck 2036.</span>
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
                      <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 flex-shrink-0">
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

        {/* Contact Section */}
        <section id="contact" className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="glass-card p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                <Globe className="w-full h-full text-cyan-500" />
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
                        <Mail className="w-5 h-5 text-cyan-400" />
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
                      <input type="text" className="w-full px-4 py-3 rounded-xl glass-card border-white/10 outline-none focus:border-cyan-500/50" placeholder="Votre nom" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Email</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl glass-card border-white/10 outline-none focus:border-cyan-500/50" placeholder="vous@entreprise.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">Message</label>
                    <textarea className="w-full px-4 py-3 rounded-xl glass-card border-white/10 outline-none focus:border-cyan-500/50 min-h-[120px]" placeholder="Contexte, objectifs, échéance..." />
                  </div>
                  <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                    Envoyer le message <ChevronRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-[var(--line)]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center p-1">
              <img src={ASSETS.logo3ds} alt="3DS" className="w-full h-full object-contain" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">© 2025 Clément MALET — Dassault Systèmes</span>
          </div>
          <div className="flex gap-6">
            <a 
              href="https://www.linkedin.com/in/clementmalet/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-widest text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
            >
              LinkedIn <ExternalLink className="w-3 h-3" />
            </a>
            {['Twitter', 'GitHub'].map(social => (
              <a key={social} href="#" className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] hover:text-cyan-400 transition-colors flex items-center gap-1">
                {social} <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Deal Modal */}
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
                      <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Résumé du Programme</h4>
                      <p className="text-[var(--muted)] leading-relaxed">{selectedDeal.summary}</p>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Piliers d'Exécution</h4>
                      <ul className="space-y-3">
                        {selectedDeal.bullets.map((b, i) => (
                          <li key={i} className="flex gap-3 text-sm text-[var(--muted)]">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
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
                        {selectedDeal.governance.map((g, i) => (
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
                        {selectedDeal.outcomes.map((o, i) => (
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

      <audio 
        ref={audioRef}
        src={ASSETS.backgroundMusic}
        loop
      />
    </div>
  );
}
