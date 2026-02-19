import { ExternalLink } from 'lucide-react';
import { ASSETS } from '../constants/assets';

export const Footer = () => {
  return (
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
            <a key={social} href="#" className="text-xs font-bold uppercase tracking-widest text-[var(--muted)] hover:text-blue-400 transition-colors flex items-center gap-1">
              {social} <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
