import { useEffect, useState } from 'react';
import { defaultState, AllocatorState, FixedCost, CompetingPriority } from './types';
import { appStorage, getWeekKey, formatCurrency } from './utils/helpers';
import { usePWAInstall } from './hooks/usePWAInstall';
import Header from './components/Header';
import FixedCostsSection from './components/FixedCostsSection';
import CompetingPrioritiesSection from './components/CompetingPrioritiesSection';
import { IncomeBlock, SummaryBlock } from './components/SummarySection';
import CheckInSection from './components/CheckInSection';
import UpdatePrompt from './components/UpdatePrompt';
import { AlertTriangle, Compass } from 'lucide-react';

const STORE_KEY = 'stacksplit:state:v3';

export default function App() {
  const [state, setState] = useState<AllocatorState | null>(null);
  const { canInstall, promptInstall } = usePWAInstall();

  // Load state on mount
  useEffect(() => {
    async function loadData() {
      try {
        const saved = await appStorage.get(STORE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setState({
            ...defaultState,
            ...parsed,
          });
        } else {
          setState(defaultState);
        }
      } catch (e) {
        console.warn('Failed to load state from storage:', e);
        setState(defaultState);
      }
    }
    loadData();
  }, []);

  // Save state to storage when state changes
  useEffect(() => {
    if (state) {
      appStorage.set(STORE_KEY, JSON.stringify(state));
    }
  }, [state]);

  if (!state) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center font-mono text-slate-500 select-none">
        <span className="animate-pulse font-bold uppercase tracking-wider text-sm">
          Loading StackSplit...
        </span>
      </div>
    );
  }

  // --- Mathematics / Calculations ---
  const lockedTotal = state.fixed.reduce((sum, item) => sum + item.amount, 0);
  const remainingIncome = state.income - lockedTotal;
  const isOverLocked = lockedTotal > state.income;
  const currencyCode = state.currencyCode || 'KES';

  // --- Handler Functions ---
  const handleIncomeChange = (income: number) => {
    setState((prev) => prev && { ...prev, income });
  };

  const handleCurrencyChange = (currencyCode: string) => {
    setState((prev) => prev && { ...prev, currencyCode });
  };

  // Fixed costs handlers
  const handleFixedNameChange = (id: string, name: string) => {
    setState(
      (prev) =>
        prev && {
          ...prev,
          fixed: prev.fixed.map((item) =>
            item.id === id ? { ...item, name } : item
          ),
        }
    );
  };

  const handleFixedAmountChange = (id: string, amount: number) => {
    setState(
      (prev) =>
        prev && {
          ...prev,
          fixed: prev.fixed.map((item) =>
            item.id === id ? { ...item, amount } : item
          ),
        }
    );
  };

  const handleAddFixed = () => {
    const newItem: FixedCost = {
      id: `f-${Date.now()}`,
      name: 'New locked obligation',
      amount: 0,
    };
    setState(
      (prev) =>
        prev && {
          ...prev,
          fixed: [...prev.fixed, newItem],
        }
    );
  };

  const handleDeleteFixed = (id: string) => {
    setState(
      (prev) =>
        prev && {
          ...prev,
          fixed: prev.fixed.filter((item) => item.id !== id || item.protected),
        }
    );
  };

  // Priorities handlers
  const handlePriorityNameChange = (id: string, name: string) => {
    setState(
      (prev) =>
        prev && {
          ...prev,
          priorities: prev.priorities.map((item) =>
            item.id === id ? { ...item, name } : item
          ),
        }
    );
  };

  const handlePriorityWeightChange = (id: string, weight: number) => {
    setState(
      (prev) =>
        prev && {
          ...prev,
          priorities: prev.priorities.map((item) =>
            item.id === id ? { ...item, weight } : item
          ),
        }
    );
  };

  const handleAddPriority = () => {
    const newItem: CompetingPriority = {
      id: `p-${Date.now()}`,
      name: 'New category',
      weight: 10,
    };
    setState(
      (prev) =>
        prev && {
          ...prev,
          priorities: [...prev.priorities, newItem],
        }
    );
  };

  const handleDeletePriority = (id: string) => {
    setState(
      (prev) =>
        prev && {
          ...prev,
          priorities: prev.priorities.filter((item) => item.id !== id),
        }
    );
  };

  // Habit check-in handler
  const currentWeekKey = getWeekKey(new Date());
  const isCheckedForThisWeek = state.lastCheckinWeek === currentWeekKey;

  const handleCheckinToggle = (checked: boolean) => {
    setState((prev) => {
      if (!prev) return prev;
      let newStreak = prev.streak;
      let newLastCheckinWeek = prev.lastCheckinWeek;
      let newLastCheckin = prev.lastCheckin;

      if (checked) {
        if (prev.lastCheckinWeek !== currentWeekKey) {
          newStreak = prev.streak + 1;
        }
        newLastCheckinWeek = currentWeekKey;
        newLastCheckin = new Date().toISOString();
      } else {
        newStreak = Math.max(0, prev.streak - 1);
        newLastCheckinWeek = null;
      }

      return {
        ...prev,
        streak: newStreak,
        lastCheckinWeek: newLastCheckinWeek,
        lastCheckin: newLastCheckin,
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans p-4 sm:p-6 md:p-10 flex flex-col items-center justify-center selection:bg-emerald-150 selection:text-emerald-900 safe-area-padding">
      <div className="w-full max-w-6xl mx-auto space-y-6">
        
        {/* Row 1: Header (8 cols) & Income block (4 cols) on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <Header
              canInstall={canInstall}
              onInstall={promptInstall}
            />
          </div>
          <div className="lg:col-span-4">
            <IncomeBlock
              income={state.income}
              currencyCode={currencyCode}
              onChangeIncome={handleIncomeChange}
              onChangeCurrency={handleCurrencyChange}
            />
          </div>
        </div>

        {/* Dynamic Warning Alert Bar if Overlocked */}
        {isOverLocked && (
          <div className="bg-rose-50 border-2 border-rose-900 text-rose-950 p-5 rounded-3xl shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-start gap-3.5 select-none animate-bounce-subtle">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-black uppercase tracking-tight text-sm">Critical Warning: Over-locked Budget</h4>
              <p className="text-xs text-rose-800 font-medium mt-1 leading-relaxed">
                Locked obligations exceed total income by <span className="font-bold underline">{formatCurrency(lockedTotal - state.income, currencyCode)}</span>. Nothing remains to split among groceries, transit, or miscellaneous necessities. Please reduce a locked amount to stabilize your cash flow.
              </p>
            </div>
          </div>
        )}

        {/* Row 2: Columns representing Locked obligations and Competing priorities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <FixedCostsSection
              fixedCosts={state.fixed}
              currencyCode={currencyCode}
              onChangeFixedName={handleFixedNameChange}
              onChangeFixedAmount={handleFixedAmountChange}
              onAddFixed={handleAddFixed}
              onDeleteFixed={handleDeleteFixed}
            />
          </div>
          <div className="lg:col-span-7">
            <CompetingPrioritiesSection
              priorities={state.priorities}
              remainingIncome={remainingIncome}
              currencyCode={currencyCode}
              onChangePriorityName={handlePriorityNameChange}
              onChangePriorityWeight={handlePriorityWeightChange}
              onAddPriority={handleAddPriority}
              onDeletePriority={handleDeletePriority}
            />
          </div>
        </div>

        {/* Row 3: Remaining balance (4 cols), Check-in (5 cols), and Verification Status (3 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Summary / Remaining Balance Block */}
          <div className="lg:col-span-4">
            <SummaryBlock
              income={state.income}
              lockedTotal={lockedTotal}
              remainingIncome={remainingIncome}
              currencyCode={currencyCode}
            />
          </div>

          {/* Habit Check-In & Streak Block */}
          <div className="lg:col-span-5">
            <CheckInSection
              streak={state.streak}
              lastCheckin={state.lastCheckin}
              isCheckedForThisWeek={isCheckedForThisWeek}
              onCheckinToggle={handleCheckinToggle}
            />
          </div>

          {/* Status / Motto verification box exactly as in Bento design */}
          <div className="lg:col-span-3">
            <div className="bg-indigo-600 border-2 border-slate-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 text-center flex flex-col justify-center items-center h-full min-h-[140px] text-white">
              <Compass className="w-8 h-8 text-indigo-200 mb-2 animate-spin-slow shrink-0" />
              <div className="text-[10px] font-black text-indigo-200 uppercase tracking-widest font-mono mb-1">
                Verification
              </div>
              <div className="text-base font-black uppercase tracking-tight">
                {isOverLocked ? 'Adjust Balances' : 'Lock & Loaded'}
              </div>
              <div className="text-[9.5px] font-bold text-indigo-200 font-mono mt-1 opacity-80 uppercase">
                {isOverLocked ? 'Deficit Detected' : 'All Systems Clear'}
              </div>
            </div>
          </div>

        </div>

        {/* Simple professional footer */}
        <div className="text-center font-mono text-[10.5px] tracking-widest text-slate-400 select-none uppercase pt-4">
          saved automatically · only you can see this · stacksplit v3.0
        </div>

      </div>

      {/* PWA Update Prompt */}
      <UpdatePrompt />
    </div>
  );
}
