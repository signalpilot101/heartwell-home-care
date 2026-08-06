import { Heart } from 'lucide-react';

type Props = {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  className?: string;
};

const sizes = {
  sm: { box: 'h-9 w-9', icon: 18, text: 'text-lg' },
  md: { box: 'h-11 w-11', icon: 22, text: 'text-xl' },
  lg: { box: 'h-14 w-14', icon: 28, text: 'text-2xl' },
};

export default function Logo({ size = 'md', variant = 'dark', className = '' }: Props) {
  const s = sizes[size];
  return (
    <a href="#top" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`${s.box} relative grid place-items-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-700/30 transition-transform duration-300 group-hover:scale-105`}
      >
        <Heart size={s.icon} strokeWidth={2.4} className="fill-white" />
      </span>
      <span className={`font-display font-semibold leading-none tracking-tight ${s.text} ${variant === 'light' ? 'text-white' : 'text-ink-900'}`}>
        Heartwell
        <span className="text-brand-500">.</span>
      </span>
    </a>
  );
}
