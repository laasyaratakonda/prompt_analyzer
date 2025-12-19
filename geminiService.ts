
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzePrompt = async (prompt: string): Promise<AnalysisResult> => {
  const model = "gemini-3-pro-preview";
  
  const systemInstruction = `
    You are an expert Prompt Engineer. Your task is to analyze user prompts and provide a deep structural critique.
    Look for:
    1. Ambiguity: Vague words like 'better', 'fast', 'some', or lack of clear constraints.
    2. Missing Context: Does the prompt explain the 'who', 'what', 'why', and 'how'?
    3. Structural Complexity: Run-on sentences, nested logic that's hard to follow, or mixed signals.
    
    Assign a score from 0-100 based on how well an LLM would likely follow this prompt.
    Provide metrics for Clarity, Specificity, and Structure.
    Identify specific spans of text that are problematic.
    Suggest a vastly improved version of the prompt.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: `Analyze this prompt for clarity and effectiveness:\n\n"${prompt}"` }] }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["score", "summary", "flags", "improvedPrompt", "metrics"],
          properties: {
            score: { type: Type.INTEGER, description: "Overall effectiveness score 0-100" },
            summary: { type: Type.STRING, description: "One paragraph executive summary of the prompt's quality" },
            metrics: {
              type: Type.OBJECT,
              required: ["clarity", "specificity", "structure"],
              properties: {
                clarity: { type: Type.INTEGER },
                specificity: { type: Type.INTEGER },
                structure: { type: Type.INTEGER }
              }
            },
            flags: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["type", "originalText", "explanation", "suggestion"],
                properties: {
                  type: { type: Type.STRING, description: "One of: ambiguity, context, complexity" },
                  originalText: { type: Type.STRING, description: "The specific text from the prompt that is being flagged" },
                  explanation: { type: Type.STRING, description: "Why this text is problematic" },
                  suggestion: { type: Type.STRING, description: "How to fix this specific part" }
                }
              }
            },
            improvedPrompt: { type: Type.STRING, description: "A complete rewrite of the prompt that fixes all issues" }
          }
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return result as AnalysisResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to analyze prompt. Please try again.");
  }
};
