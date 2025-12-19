
import React from 'react';

interface PromptInputProps {
  value: string;
  onChange: (val: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onAnalyze, isLoading }) => {
  const characters = value.length;
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="relative">
      <textarea
        className="w-full min-h-[160px] p-4 text-lg border-2 border-slate-100 rounded-xl focus:border-indigo-500 focus:ring-0 transition-all resize-none outline-none placeholder:text-slate-300"
        placeholder="Enter your AI prompt here (e.g., 'Write a story about a robot who wants to be human')..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={isLoading}
      />
      
      <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex gap-4 text-sm text-slate-400">
          <span className="flex items-center gap-1">
            <i className="fa-solid fa-font"></i> {characters} chars
          </span>
          <span className="flex items-center gap-1">
            <i className="fa-solid fa-align-left"></i> {words} words
          </span>
        </div>
        
        <button
          onClick={onAnalyze}
          disabled={isLoading || !value.trim()}
          className={`
            w-full sm:w-auto px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95
            ${isLoading || !value.trim() 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none' 
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'}
          `}
        >
          {isLoading ? (
            <>
              <i className="fa-solid fa-spinner animate-spin"></i>
              Analyzing...
            </>
          ) : (
            <>
              <i className="fa-solid fa-bolt-lightning"></i>
              Run Analysis
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PromptInput;
