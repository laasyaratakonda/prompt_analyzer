
import React from 'react';

interface MetricBarProps {
  label: string;
  value: number;
  color: 'indigo' | 'emerald' | 'violet' | 'amber';
}

const MetricBar: React.FC<MetricBarProps> = ({ label, value, color }) => {
  const colorMap = {
    indigo: 'bg-indigo-500',
    emerald: 'bg-emerald-500',
    violet: 'bg-violet-500',
    amber: 'bg-amber-500'
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-sm">
        <span className="font-semibold text-slate-600">{label}</span>
        <span className="font-mono text-slate-400">{value}%</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorMap[color]} transition-all duration-1000 ease-out`} 
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

export default MetricBar;
