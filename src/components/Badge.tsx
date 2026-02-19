import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'warning' | 'accent';
}

export const Badge = ({ children, variant = "default" }: BadgeProps) => {
  const variants: Record<string, string> = {
    default: "bg-white/5 border-white/10 text-[var(--muted)]",
    primary: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    warning: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    accent: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
  };
  return (
    <span className={`px-3 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider ${variants[variant]}`}>
      {children}
    </span>
  );
};
