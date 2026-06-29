import { Trash2, Lock, Plus } from 'lucide-react';
import { FixedCost } from '../types';
import { formatCurrency, getCurrency } from '../utils/helpers';

interface FixedCostsSectionProps {
  fixedCosts: FixedCost[];
  currencyCode: string;
  onChangeFixedName: (id: string, name: string) => void;
  onChangeFixedAmount: (id: string, amount: number) => void;
  onAddFixed: () => void;
  onDeleteFixed: (id: string) => void;
}

export default function FixedCostsSection({
  fixedCosts,
  currencyCode,
  onChangeFixedName,
  onChangeFixedAmount,
  onAddFixed,
  onDeleteFixed,
}: FixedCostsSectionProps) {
  const subtotal = fixedCosts.reduce((sum, item) => sum + item.amount, 0);
  const currency = getCurrency(currencyCode);

  return (
    <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 flex flex-col h-full select-none">
      {/* Block Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-black uppercase tracking-tight text-slate-950 flex items-center gap-1.5">
          <span className="font-mono text-slate-400">1.</span> Locked Obligations
        </h2>
        <span className="bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider text-rose-600">
          NON-NEGOTIABLE
        </span>
      </div>

      {/* Scrollable list area */}
      <div className="space-y-3 flex-grow max-h-[360px] overflow-y-auto pr-1">
        {fixedCosts.map((item) => (
          <div
            key={item.id}
            className={`flex items-center justify-between pb-2 border-b border-slate-100 hover:border-slate-200 group transition-all duration-150 ${
              item.protected ? 'text-emerald-600 font-bold' : 'text-slate-700'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0 flex-1">
              {item.protected ? (
                <Lock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-slate-400 transition-colors shrink-0" />
              )}
              <input
                type="text"
                value={item.name}
                onChange={(e) => onChangeFixedName(item.id, e.target.value)}
                placeholder="Obligation name"
                className={`w-full text-sm bg-transparent border-b border-transparent focus:border-dashed focus:border-slate-300 focus:outline-none py-0.5 truncate transition-all ${
                  item.protected ? 'font-bold text-emerald-600 placeholder:text-emerald-600/40' : 'font-semibold text-slate-850 placeholder:text-slate-400'
                }`}
              />
            </div>

            <div className="flex items-center gap-2 pl-3 shrink-0">
              <div className="flex items-center">
                <span className="font-mono text-xs text-slate-400 mr-0.5">{currency.symbol}</span>
                <input
                  type="number"
                  value={item.amount === 0 ? '' : item.amount}
                  onChange={(e) => {
                    const val = Math.max(0, parseInt(e.target.value, 10) || 0);
                    onChangeFixedAmount(item.id, val);
                  }}
                  placeholder="0"
                  min="0"
                  className={`w-20 font-mono text-sm text-right bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none py-0.5 transition-all ${
                    item.protected ? 'font-extrabold text-emerald-600' : 'font-bold text-slate-800'
                  }`}
                />
              </div>

              {!item.protected ? (
                <button
                  onClick={() => onDeleteFixed(item.id)}
                  className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer p-1 rounded hover:bg-slate-50 focus:opacity-100"
                  title="Remove locked obligation"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="w-6 h-6 block shrink-0" />
              )}
            </div>
          </div>
        ))}

        {fixedCosts.length === 0 && (
          <div className="text-center py-6 text-xs text-slate-400 font-medium">
            No locked obligations listed yet.
          </div>
        )}
      </div>

      {/* Button & Subtotal footer inside card */}
      <div className="mt-4 pt-4 border-t-2 border-dashed border-slate-100">
        <button
          onClick={onAddFixed}
          className="font-mono text-xs font-bold text-slate-500 hover:text-slate-900 border-2 border-dashed border-slate-200 hover:border-slate-900 rounded-2xl py-2.5 px-4 w-full flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer focus:outline-none active:translate-y-0.5"
          id="add-locked-item-button"
        >
          <Plus className="w-3.5 h-3.5" /> Add Locked Item
        </button>

        <div className="mt-4 flex justify-between items-center bg-slate-50 border border-slate-150 rounded-2xl p-4">
          <span className="text-xs font-black uppercase text-slate-400 tracking-wider">
            Locked Subtotal
          </span>
          <span className="text-xl font-mono font-black text-slate-900">
            {formatCurrency(subtotal, currencyCode)}
          </span>
        </div>
      </div>
    </div>
  );
}
