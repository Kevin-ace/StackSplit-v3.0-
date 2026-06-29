import { motion } from 'motion/react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { formatCurrency, getCurrency } from '../utils/helpers';
import CurrencySelector from './CurrencySelector';

interface IncomeBlockProps {
  income: number;
  currencyCode: string;
  onChangeIncome: (income: number) => void;
  onChangeCurrency: (code: string) => void;
}

export function IncomeBlock({ income, currencyCode, onChangeIncome, onChangeCurrency }: IncomeBlockProps) {
  const currency = getCurrency(currencyCode);

  return (
    <div className="bg-emerald-500 border-2 border-slate-900 rounded-3xl p-6 flex flex-col justify-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 select-none text-white h-full min-h-[140px]">
      <div className="flex items-center justify-between mb-1">
        <label className="text-[10px] font-black text-emerald-950 uppercase tracking-[0.2em]">
          Total Liquid Income
        </label>
        <CurrencySelector
          currencyCode={currencyCode}
          onChangeCurrency={onChangeCurrency}
        />
      </div>
      <div className="text-3xl sm:text-4xl font-black text-white flex items-center gap-1.5 font-mono">
        <span className="text-2xl opacity-70 font-sans font-bold">{currency.symbol}</span>
        <input
          type="number"
          value={income === 0 ? '' : income}
          onChange={(e) => {
            const val = Math.max(0, parseInt(e.target.value, 10) || 0);
            onChangeIncome(val);
          }}
          placeholder="0"
          min="0"
          id="income-input"
          className="w-full bg-transparent text-white font-mono font-black text-3xl sm:text-4xl focus:outline-none placeholder:text-white/30 tracking-tighter border-b border-transparent focus:border-white/20 transition-all pb-1 select-all"
        />
      </div>
    </div>
  );
}

interface SummaryBlockProps {
  income: number;
  lockedTotal: number;
  remainingIncome: number;
  currencyCode: string;
}

export function SummaryBlock({ income, lockedTotal, remainingIncome, currencyCode }: SummaryBlockProps) {
  const isOverLocked = lockedTotal > income;

  return (
    <div className="bg-slate-900 border-2 border-slate-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 select-none text-white flex flex-col justify-between h-full min-h-[140px] relative overflow-hidden">
      {/* Dynamic Background Warning Pulse */}
      {isOverLocked && (
        <div className="absolute inset-0 bg-rose-950/10 pointer-events-none animate-pulse" />
      )}

      <div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
          Remaining Balance
        </div>
        <div className={`text-2xl sm:text-3xl font-mono font-black tracking-tight ${isOverLocked ? 'text-rose-400' : 'text-emerald-400'}`}>
          {formatCurrency(remainingIncome, currencyCode)}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 mt-3 pt-2 border-t border-slate-800">
        <span className="text-[10px] text-slate-500 font-mono">
          Locked: {formatCurrency(lockedTotal, currencyCode)}
        </span>
        
        <div>
          {isOverLocked ? (
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-rose-500/10 border border-rose-500/30 rounded-full text-rose-400 text-[9.5px] font-black uppercase tracking-wider">
              <AlertTriangle className="w-3 h-3 shrink-0" /> Over-locked
            </div>
          ) : income > 0 ? (
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-[9.5px] font-black uppercase tracking-wider">
              <ShieldCheck className="w-3 h-3 shrink-0" /> Fully Allocated
            </div>
          ) : (
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-slate-400 text-[9.5px] font-black uppercase tracking-wider">
              Awaiting Income
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
