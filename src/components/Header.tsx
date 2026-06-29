import { Printer, Download } from 'lucide-react';
import { formatDate } from '../utils/helpers';

interface HeaderProps {
  canInstall: boolean;
  onInstall: () => void;
}

export default function Header({ canInstall, onInstall }: HeaderProps) {
  const currentDate = formatDate(new Date());

  return (
    <div className="bg-white border-2 border-slate-900 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] transition-all duration-200 select-none">
      <div>
        <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-slate-900 flex flex-wrap items-center gap-2">
          STACKSPLIT
          <span className="text-emerald-600 font-mono text-xs bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 uppercase tracking-wider font-bold">
            v3.0 PWA
          </span>
        </h1>
        <p className="text-slate-500 font-medium text-sm mt-1">
          Lock your stack. Split the rest. Stay disciplined.
        </p>
      </div>
      
      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 shrink-0 border-t md:border-t-0 border-slate-100 pt-3 md:pt-0 w-full md:w-auto">
        <div className="text-left md:text-right font-mono text-sm">
          <div className="text-slate-400 uppercase tracking-widest text-[10px] font-bold mb-0.5">
            Audit Period
          </div>
          <div className="font-extrabold text-slate-800 text-[13px] sm:text-sm">
            {currentDate.toUpperCase()}
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {canInstall && (
            <button
              onClick={onInstall}
              className="print:hidden inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-black uppercase tracking-wider px-4 py-2.5 border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all duration-150 cursor-pointer shrink-0"
              id="install-app-button"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Install</span>
            </button>
          )}

          <button
            onClick={() => window.print()}
            className="print:hidden inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-black uppercase tracking-wider px-4 py-2.5 border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_rgba(16,185,129,1)] hover:shadow-[4px_4px_0px_0px_rgba(16,185,129,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(16,185,129,1)] transition-all duration-150 cursor-pointer shrink-0"
            id="export-pdf-button"
          >
            <Printer className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
