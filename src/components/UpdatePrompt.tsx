import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw } from 'lucide-react';

export default function UpdatePrompt() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, r) {
      // Check for updates every hour
      if (r) {
        setInterval(() => r.update(), 60 * 60 * 1000);
      }
    },
  });

  if (!needRefresh) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
      <button
        onClick={() => updateServiceWorker(true)}
        className="inline-flex items-center gap-2 bg-slate-900 text-white text-xs font-mono font-bold uppercase tracking-wider px-5 py-3 rounded-2xl border-2 border-emerald-500 shadow-[0_4px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_4px_30px_rgba(16,185,129,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
        id="update-prompt-button"
      >
        <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin-slow" />
        Update Available — Tap to Refresh
      </button>
    </div>
  );
}
