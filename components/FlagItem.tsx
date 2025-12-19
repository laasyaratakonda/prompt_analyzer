
import React from 'react';
import { PromptFlag, FlagType } from '../types';

interface FlagItemProps {
  flag: PromptFlag;
}

const FlagItem: React.FC<FlagItemProps> = ({ flag }) => {
  const config = {
    [FlagType.AMBIGUITY]: {
      icon: 'fa-triangle-exclamation',
      color: 'amber',
      label: 'Ambiguity Detected'
    },
    [FlagType.CONTEXT]: {
      icon: 'fa-circle-info',
      color: 'blue',
      label: 'Missing Context'
    },
    [FlagType.COMPLEXITY]: {
      icon: 'fa-diagram-project',
      color: 'purple',
      label: 'Structural Complexity'
    }
  }[flag.type];

  const colorClass = {
    amber: 'border-amber-200 bg-amber-50 text-amber-800',
    blue: 'border-blue-200 bg-blue-50 text-blue-800',
    purple: 'border-purple-200 bg-purple-50 text-purple-800'
  }[config.color];

  const iconColorClass = {
    amber: 'text-amber-500',
    blue: 'text-blue-500',
    purple: 'text-purple-500'
  }[config.color];

  return (
    <div className={`p-4 rounded-xl border flex flex-col gap-3 h-full transition-transform hover:scale-[1.01] ${colorClass}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <i className={`fa-solid ${config.icon} ${iconColorClass}`}></i>
          <span className="font-bold text-sm tracking-tight">{config.label}</span>
        </div>
        <div className="text-[10px] font-mono px-1.5 py-0.5 rounded border bg-white/50 uppercase">
          {flag.type}
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="text-sm font-medium">
          Found: <span className="italic font-bold">"{flag.originalText}"</span>
        </div>
        <p className="text-xs leading-relaxed opacity-90">
          {flag.explanation}
        </p>
      </div>

      <div className="mt-auto pt-2 border-t border-black/5 flex items-start gap-2">
        <i className="fa-solid fa-lightbulb text-indigo-500 text-[10px] mt-1"></i>
        <div className="text-xs">
          <span className="font-bold">Recommendation:</span> {flag.suggestion}
        </div>
      </div>
    </div>
  );
};

export default FlagItem;
