
import React from 'react';
import { HistoryItem } from '../types';

interface HistorySidebarProps {
  history: HistoryItem[];
  onSelectItem: (item: HistoryItem) => void;
}

const HistorySidebar: React.FC<HistorySidebarProps> = ({ history, onSelectItem }) => {
  return (
    <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex-shrink-0 border-r border-slate-800 flex flex-col h-auto md:h-screen sticky top-0">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <i className="fa-solid fa-clock-rotate-left text-indigo-400"></i>
        <h2 className="font-bold text-white tracking-wide uppercase text-xs">Analysis History</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {history.length === 0 ? (
          <div className="py-12 px-4 text-center">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-inbox text-slate-600"></i>
            </div>
            <p className="text-xs text-slate-500">No previous sessions yet. Run an analysis to see history here.</p>
          </div>
        ) : (
          history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="w-full text-left p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 hover:text-white transition-all group border border-transparent hover:border-slate-700"
            >
              <div className="flex justify-between items-start mb-1">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  item.result.score >= 80 ? 'bg-emerald-500/20 text-emerald-400' :
                  item.result.score >= 50 ? 'bg-indigo-500/20 text-indigo-400' :
                  'bg-rose-500/20 text-rose-400'
                }`}>
                  Score: {item.result.score}
                </span>
                <span className="text-[10px] text-slate-500">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-xs line-clamp-2 leading-relaxed opacity-70 group-hover:opacity-100">
                {item.originalPrompt}
              </p>
            </button>
          ))
        )}
      </div>
      
      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="p-3 bg-indigo-600/10 rounded-xl border border-indigo-500/20">
          <p className="text-[10px] font-medium text-indigo-300 mb-1">PRO TIP</p>
          <p className="text-[11px] text-slate-400 leading-tight">
            Use "Show me step by step" to improve structural scoring.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default HistorySidebar;
