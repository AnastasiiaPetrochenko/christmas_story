import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/format';

interface Props {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  label: string;
  className?: string;
}

/** Styled native select (keeps native accessibility and mobile pickers). */
export function Select({ value, onChange, options, placeholder, label, className }: Props) {
  return (
    <label className={cn('relative block', className)}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="glass h-11 w-full appearance-none rounded-full pl-4 pr-10 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold-400/30 [&>option]:bg-night-900"
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-gold-300" />
    </label>
  );
}
