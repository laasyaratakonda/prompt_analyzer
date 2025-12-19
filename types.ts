
export enum FlagType {
  AMBIGUITY = 'ambiguity',
  CONTEXT = 'context',
  COMPLEXITY = 'complexity'
}

export interface PromptFlag {
  type: FlagType;
  originalText: string;
  explanation: string;
  suggestion: string;
}

export interface AnalysisResult {
  score: number;
  summary: string;
  flags: PromptFlag[];
  improvedPrompt: string;
  metrics: {
    clarity: number;
    specificity: number;
    structure: number;
  };
}

export interface HistoryItem {
  id: string;
  originalPrompt: string;
  result: AnalysisResult;
  timestamp: number;
}
