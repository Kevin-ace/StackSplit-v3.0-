import { Trash2, Plus } from 'lucide-react';
import { CompetingPriority } from '../types';
import { formatCurrency } from '../utils/helpers';

interface CompetingPrioritiesSectionProps {
  priorities: CompetingPriority[];
  remainingIncome: number;
  currencyCode: string;
  onChangePriorityName: (id: string, name: string) => void;
  onChangePriorityWeight: (id: string, weight: number) => void;
  onAddPriority: () => void;
  onDeletePriority: (id: string) => void;
}

const BAR_COLORS = [
  'bg-emerald-500',
  'bg-indigo-500',
  'bg-amber-400',
  'bg-rose-400',
  'bg-sky-500',
  'bg-violet-500',
  'bg-orange-400',
];

export default function CompetingPrioritiesSection({
  priorities,
  remainingIncome,
  currencyCode,
  onChangePriorityName,
  onChangePriorityWeight,
  onAddPriority,
  onDeletePriority,
}: CompetingPrioritiesSectionProps) {
  const totalWeight = priorities.reduce((sum, p) => sum + p.weight, 0) || 1;

  return (
    <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 flex flex-col h-full select-none">
      {/* Block Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-black uppercase tracking-tight text-slate-950 flex items-center gap-1.5">
          <span className="font-mono text-slate-400">2.</span> Competing Weights
        </h2>
        <span className="bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider text-indigo-600">
          ADAPTIVE SPLIT
        </span>
      </div>

      {/* Priorities and Adaptive Slider split */}
      <div className="space-y-5 flex-grow max-h-[360px] overflow-y-auto pr-1">
        {priorities.map((item, index) => {
          const percentage = (item.weight / totalWeight) * 100;
          const allocatedAmt = remainingIncome > 0 ? remainingIncome * (item.weight / totalWeight) : 0;
          const barColorClass = BAR_COLORS[index % BAR_COLORS.length];

          return (
            <div
              key={item.id}
              className="space-y-2 pb-3 border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 p-1.5 rounded-xl transition-all duration-150 group"
            >
              {/* Row 1: Name and values */}
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => onChangePriorityName(item.id, e.target.value)}
                  placeholder="Category name"
                  className="font-bold text-sm text-slate-800 bg-transparent border-b border-transparent focus:border-dashed focus:border-slate-300 focus:outline-none py-0.5 truncate transition-all placeholder:text-slate-400 flex-grow"
                />

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[11px] font-black bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
                    {percentage.toFixed(0)}%
                  </span>
                  <span className="font-mono text-sm text-emerald-600 font-extrabold">
                    {formatCurrency(allocatedAmt, currencyCode)}
                  </span>
                  <button
                    onClick={() => onDeletePriority(item.id)}
                    className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer p-0.5 rounded hover:bg-slate-50 opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Remove category"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Row 2: Sliders & visual split */}
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max={Math.max(totalWeight, 100)}
                  value={item.weight}
                  onChange={(e) => onChangePriorityWeight(item.id, parseInt(e.target.value, 10) || 0)}
                  className="flex-grow accent-slate-900 cursor-pointer h-2 bg-slate-100 border border-slate-200 rounded-lg appearance-none touch-pan-x"
                />
              </div>

              {/* Row 3: Solid Neo-brutalist visual bar tracker */}
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60 relative">
                <div
                  className={`h-full ${barColorClass} transition-all duration-300`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}

        {priorities.length === 0 && (
          <div className="text-center py-6 text-xs text-slate-400 font-medium">
            No competing categories added yet. Click below to add.
          </div>
        )}
      </div>

      {/* Control Footer */}
      <div className="mt-4 pt-4 border-t-2 border-dashed border-slate-100">
        <button
          onClick={onAddPriority}
          className="font-mono text-xs font-bold text-slate-500 hover:text-slate-900 border-2 border-dashed border-slate-200 hover:border-slate-900 rounded-2xl py-2.5 px-4 w-full flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer focus:outline-none active:translate-y-0.5"
          id="add-competing-category-button"
        >
          <Plus className="w-3.5 h-3.5" /> Add Competing Category
        </button>

        <div className="mt-4 p-3.5 bg-slate-50 rounded-2xl border border-slate-150">
          <p className="text-[10.5px] leading-relaxed text-slate-500 font-medium italic">
            "Once locked obligations are cleared, remaining capital is distributed strictly by weight. Adjusting one requires reducing another."
          </p>
        </div>
      </div>
    </div>
  );
}
