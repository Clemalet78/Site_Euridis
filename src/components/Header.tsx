import { Sun, Moon, VolumeX, Volume2 } from 'lucide-react';
import { ASSETS } from '../constants/assets';

interface HeaderProps {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  isMuted: boolean;
  setIsMuted: (isMuted: boolean) => void;
}

export const Header = ({ theme, setTheme, isMuted, setIsMuted }: HeaderProps) => {
  return (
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
  );
};
