import { motion } from 'motion/react';
import { Sparkles, CalendarDays, Check } from 'lucide-react';
import { formatDate } from '../utils/helpers';

interface CheckInSectionProps {
  streak: number;
  lastCheckin: string | null;
  isCheckedForThisWeek: boolean;
  onCheckinToggle: (checked: boolean) => void;
}

export default function CheckInSection({
  streak,
  lastCheckin,
  isCheckedForThisWeek,
  onCheckinToggle,
}: CheckInSectionProps) {
  const formattedLastCheckin = lastCheckin
    ? `Verified on ${formatDate(new Date(lastCheckin))}`
    : 'Last check-in: never';

  // Dynamic titles/ranks for streaks
  let streakRank = 'Awaiting Start';
  let streakColor = 'text-slate-400';
  if (streak > 0 && streak < 3) {
    streakRank = 'Getting Warm';
    streakColor = 'text-amber-500';
  } else if (streak >= 3 && streak < 8) {
    streakRank = 'Consistency Prince';
    streakColor = 'text-orange-500';
  } else if (streak >= 8) {
    streakRank = 'Consistency King';
    streakColor = 'text-amber-500 font-extrabold';
  }

  return (
    <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 select-none flex flex-col md:flex-row md:items-center justify-between gap-6 h-full min-h-[140px]">
      
      {/* Visual Streak display */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-200 flex items-center justify-center text-3xl shrink-0 select-none shadow-[2px_2px_0px_0px_rgba(15,23,42,0.15)]">
          {streak > 0 ? '🔥' : '⏳'}
        </div>
        <div>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono">
            Habit Streak
          </div>
          <div className="text-xl font-black text-slate-900 flex flex-wrap items-baseline gap-1.5 leading-none mt-1">
            <span>{streak} {streak === 1 ? 'Week' : 'Weeks'}</span>
            <span className={`text-xs font-semibold italic ${streakColor}`}>
              {streakRank}
            </span>
          </div>
          <div className="text-[10.5px] text-slate-500 font-mono mt-1 flex items-center gap-1">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>{formattedLastCheckin}</span>
          </div>
        </div>
      </div>

      {/* Interactive Toggle Checkbox */}
      <div className="flex-1 max-w-sm md:border-l md:border-dashed md:border-slate-200 md:pl-6">
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-mono mb-2">
          Weekly Verification Check
        </div>
        
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative flex items-center mt-0.5">
            <input
              type="checkbox"
              checked={isCheckedForThisWeek}
              onChange={(e) => onCheckinToggle(e.target.checked)}
              className="peer sr-only"
            />
            {/* Neo-brutalist square checkbox style */}
            <div className="w-6 h-6 border-2 border-slate-950 rounded-lg bg-white peer-checked:bg-emerald-500 peer-checked:text-white flex items-center justify-center transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] group-hover:translate-x-[-0.5px] group-hover:translate-y-[-0.5px] group-hover:shadow-[2.5px_2.5px_0px_0px_rgba(15,23,42,1)] peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-500">
              <motion.div
                initial={false}
                animate={{ scale: isCheckedForThisWeek ? 1 : 0 }}
                className="text-white"
              >
                <Check className="w-4 h-4 stroke-[3px]" />
              </motion.div>
            </div>
          </div>
          <span className="text-xs font-semibold leading-relaxed text-slate-600 group-hover:text-slate-900 transition-colors select-none">
            I followed this split this week — no exceptions made without re-running the numbers.
          </span>
        </label>
      </div>

    </div>
  );
}
