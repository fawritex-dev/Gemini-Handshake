
import React, { useState, useCallback } from 'react';
import { generateGeminiResponse } from './services/geminiService';
import { SolutionState } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [solution, setSolution] = useState<SolutionState>({
    text: '',
    isLoading: false,
    error: null,
  });

  const handleSend = useCallback(async () => {
    if (!prompt.trim()) return;

    setSolution(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await generateGeminiResponse(prompt);
      setSolution({
        text: result,
        isLoading: false,
        error: null,
      });
    } catch (err: any) {
      setSolution({
        text: '',
        isLoading: false,
        error: err.message || 'Failed to generate a solution.',
      });
    }
  }, [prompt]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Gemini Solution Studio
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Enter your query below to receive a high-fidelity AI-generated response.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 space-y-4">
            <textarea
              id="prompt"
              rows={8}
              className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-4 text-gray-800 placeholder-gray-400 bg-gray-50 resize-none transition-colors duration-200"
              placeholder="Type your question or prompt here..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            
            <div className="flex justify-end pt-2">
              <button
                onClick={handleSend}
                disabled={solution.isLoading || !prompt.trim()}
                className={`inline-flex items-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {solution.isLoading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </span>
                ) : (
                  'Send Request'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Solution Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <span className="w-1 h-6 bg-indigo-500 rounded-full mr-3"></span>
            Solution
          </h2>
          
          <div className={`min-h-[200px] bg-white rounded-xl border border-gray-200 p-8 shadow-sm transition-all duration-300 ${solution.error ? 'border-red-200 bg-red-50' : ''}`}>
            {solution.isLoading && (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-gray-500">Gemini is thinking...</p>
              </div>
            )}

            {!solution.isLoading && solution.error && (
              <div className="text-red-600 text-sm bg-red-100/50 p-4 rounded-lg border border-red-100">
                <strong className="font-semibold">Error:</strong> {solution.error}
              </div>
            )}

            {!solution.isLoading && !solution.error && solution.text && (
              <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
                {solution.text}
              </div>
            )}

            {!solution.isLoading && !solution.error && !solution.text && (
              <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                <svg className="w-12 h-12 mb-3 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <p>Your solution will appear here after clicking send.</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            Powered by Gemini AI • Professional Solution Engine
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
