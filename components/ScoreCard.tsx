
import React from 'react';

interface ScoreCardProps {
  score: number;
}

const ScoreCard: React.FC<ScoreCardProps> = ({ score }) => {
  const getScoreColor = () => {
    if (score >= 85) return 'text-emerald-500';
    if (score >= 65) return 'text-indigo-500';
    if (score >= 40) return 'text-amber-500';
    return 'text-rose-500';
  };

  const getScoreBg = () => {
    if (score >= 85) return 'from-emerald-500/10 to-emerald-500/0';
    if (score >= 65) return 'from-indigo-500/10 to-indigo-500/0';
    if (score >= 40) return 'from-amber-500/10 to-amber-500/0';
    return 'from-rose-500/10 to-rose-500/0';
  };

  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className={`h-full bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden`}>
      <div className={`absolute inset-0 bg-gradient-to-b ${getScoreBg()} pointer-events-none`}></div>
      <h3 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-4">Quality Score</h3>
      
      <div className="relative flex items-center justify-center">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-slate-100"
          />
          <circle
            cx="64"
            cy="64"
            r="40"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            className={`${getScoreColor()} transition-all duration-1000 ease-out`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-black ${getScoreColor()}`}>{score}</span>
          <span className="text-[10px] font-bold text-slate-400">/ 100</span>
        </div>
      </div>
      
      <p className={`mt-4 font-bold ${getScoreColor()}`}>
        {score >= 85 ? 'Highly Effective' : 
         score >= 65 ? 'Clear but Vague' : 
         score >= 40 ? 'Needs Improvement' : 'Ineffective'}
      </p>
    </div>
  );
};

export default ScoreCard;
