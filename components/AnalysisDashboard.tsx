
import React, { useMemo } from 'react';
import { AnalysisResult, FlagType } from '../types';
import ScoreCard from './ScoreCard';
import MetricBar from './MetricBar';
import FlagItem from './FlagItem';

interface AnalysisDashboardProps {
  result: AnalysisResult;
  originalPrompt: string;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, originalPrompt }) => {
  const highlightedPrompt = useMemo(() => {
    let text = originalPrompt;
    // Simple implementation: highlighting spans of originalText
    // In a production app, we'd want more robust range-based highlighting
    result.flags.forEach((flag, idx) => {
      const color = flag.type === FlagType.AMBIGUITY ? 'bg-amber-100 border-amber-300 text-amber-800' :
                    flag.type === FlagType.CONTEXT ? 'bg-blue-100 border-blue-300 text-blue-800' :
                    'bg-purple-100 border-purple-300 text-purple-800';
      
      // Basic replacement for demo purposes. Warning: This can break with overlapping text.
      const regex = new RegExp(`(${flag.originalText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      text = text.replace(regex, `<mark class="px-1 rounded border-b-2 font-medium ${color}">$1</mark>`);
    });
    return text;
  }, [originalPrompt, result.flags]);

  return (
    <div className="space-y-8 pb-12">
      {/* Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ScoreCard score={result.score} />
        </div>
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-800">Prompt Metrics</h3>
          <div className="space-y-4">
            <MetricBar label="Clarity" value={result.metrics.clarity} color="indigo" />
            <MetricBar label="Specificity" value={result.metrics.specificity} color="emerald" />
            <MetricBar label="Structure" value={result.metrics.structure} color="violet" />
          </div>
          <div className="pt-4 border-t border-slate-100">
            <p className="text-slate-600 text-sm italic leading-relaxed">
              "{result.summary}"
            </p>
          </div>
        </div>
      </div>

      {/* Visual Feedback Area */}
      <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <i className="fa-solid fa-eye text-indigo-500"></i>
          Visual Breakdown
        </h3>
        <div 
          className="p-6 bg-slate-50 rounded-xl text-lg leading-loose border border-slate-100"
          dangerouslySetInnerHTML={{ __html: highlightedPrompt }}
        />
        <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider">
          <span className="flex items-center gap-1.5"><div className="w-3 h-3 bg-amber-200 border border-amber-400 rounded-sm"></div> Ambiguity</span>
          <span className="flex items-center gap-1.5"><div className="w-3 h-3 bg-blue-200 border border-blue-400 rounded-sm"></div> Context Gap</span>
          <span className="flex items-center gap-1.5"><div className="w-3 h-3 bg-purple-200 border border-purple-400 rounded-sm"></div> Complexity</span>
        </div>
      </section>

      {/* Detailed Flags */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <i className="fa-solid fa-flag text-rose-500"></i>
          Issues Detected ({result.flags.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {result.flags.map((flag, idx) => (
            <FlagItem key={idx} flag={flag} />
          ))}
          {result.flags.length === 0 && (
            <div className="col-span-full p-8 text-center bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100">
              <i className="fa-solid fa-circle-check text-3xl mb-2"></i>
              <p className="font-bold">Excellent work! No issues found.</p>
            </div>
          )}
        </div>
      </section>

      {/* Improved Suggestion */}
      <section className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-sparkles"></i>
            Optimization Suggestion
          </h3>
          <button 
            onClick={() => navigator.clipboard.writeText(result.improvedPrompt)}
            className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border border-white/20"
          >
            <i className="fa-solid fa-copy mr-2"></i> Copy
          </button>
        </div>
        <div className="bg-black/10 backdrop-blur-sm p-5 rounded-xl border border-white/10 font-mono text-sm leading-relaxed whitespace-pre-wrap">
          {result.improvedPrompt}
        </div>
        <div className="mt-4 flex items-center gap-2 text-indigo-100 text-sm">
          <i className="fa-solid fa-circle-info"></i>
          <span>This optimized prompt incorporates structured context, clear constraints, and active voice for better LLM performance.</span>
        </div>
      </section>
    </div>
  );
};

export default AnalysisDashboard;
