
import React, { useState, useCallback } from 'react';
import { analyzePrompt } from './geminiService';
import { AnalysisResult, HistoryItem } from './types';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import AnalysisDashboard from './components/AnalysisDashboard';
import HistorySidebar from './components/HistorySidebar';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!prompt.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    try {
      const analysisResult = await analyzePrompt(prompt);
      setResult(analysisResult);
      
      const newHistoryItem: HistoryItem = {
        id: crypto.randomUUID(),
        originalPrompt: prompt,
        result: analysisResult,
        timestamp: Date.now()
      };
      setHistory(prev => [newHistoryItem, ...prev].slice(0, 10));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadHistoryItem = (item: HistoryItem) => {
    setPrompt(item.originalPrompt);
    setResult(item.result);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col md:flex-row">
      <HistorySidebar 
        history={history} 
        onSelectItem={loadHistoryItem} 
      />
      
      <main className="flex-1 flex flex-col overflow-y-auto">
        <Header />
        
        <div className="max-w-4xl mx-auto w-full px-4 py-8 space-y-8 pb-24">
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-wand-magic-sparkles text-indigo-500"></i>
              Your Prompt
            </h2>
            <PromptInput 
              value={prompt} 
              onChange={setPrompt} 
              onAnalyze={handleAnalyze} 
              isLoading={isAnalyzing} 
            />
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-100 text-red-700 rounded-lg flex items-center gap-2">
                <i className="fa-solid fa-circle-exclamation"></i>
                {error}
              </div>
            )}
          </section>

          {result && !isAnalyzing && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <AnalysisDashboard result={result} originalPrompt={prompt} />
            </div>
          )}
          
          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <i className="fa-solid fa-brain text-indigo-500 animate-pulse"></i>
                </div>
              </div>
              <p className="text-slate-500 font-medium">Deconstructing linguistic patterns...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
