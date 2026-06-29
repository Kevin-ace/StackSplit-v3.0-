import { ChevronDown } from 'lucide-react';
import { CURRENCIES } from '../types';

interface CurrencySelectorProps {
  currencyCode: string;
  onChangeCurrency: (code: string) => void;
}

export default function CurrencySelector({ currencyCode, onChangeCurrency }: CurrencySelectorProps) {
  const selected = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];

  return (
    <div className="relative inline-flex items-center" id="currency-selector">
      <select
        value={currencyCode}
        onChange={(e) => onChangeCurrency(e.target.value)}
        className="appearance-none bg-white/10 text-white text-xs font-mono font-bold border border-white/20 rounded-xl px-3 py-1.5 pr-7 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400/50 hover:bg-white/15 transition-all uppercase tracking-wider"
        aria-label="Select currency"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code} className="bg-slate-900 text-white">
            {c.symbol} {c.code}
          </option>
        ))}
      </select>
      <ChevronDown className="w-3.5 h-3.5 text-white/60 absolute right-2 pointer-events-none" />
    </div>
  );
}
