
import React, { useState } from 'react';
import { Note, ChatMessage } from '../types';
import { summarizeNotes, chatWithNotes } from '../services/geminiService';

interface AISummaryProps {
  notes: Note[];
}

const AISummary: React.FC<AISummaryProps> = ({ notes }) => {
  const [summary, setSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    try {
      const res = await summarizeNotes(notes);
      setSummary(res);
    } catch (error) {
      console.error(error);
      setSummary("Error generating summary.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAskQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: query };
    setChatHistory(prev => [...prev, userMsg]);
    setQuery('');
    setIsLoading(true);

    try {
      const answer = await chatWithNotes(notes, query);
      const botMsg: ChatMessage = { role: 'model', text: answer };
      setChatHistory(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      setChatHistory(prev => [...prev, { role: 'model', text: "Sorry, I had trouble finding that information." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 h-full flex flex-col space-y-6">
      <div className="flex items-center space-x-2 text-blue-600">
        <i className="fa-solid fa-sparkles text-lg"></i>
        <h2 className="text-lg font-bold">Study Buddy AI</h2>
      </div>

      <div className="space-y-4">
        <button 
          onClick={handleGenerateSummary}
          disabled={isLoading || notes.length === 0}
          className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center space-x-2"
        >
          {isLoading ? <i className="fa-solid fa-spinner animate-spin"></i> : <i className="fa-solid fa-bolt"></i>}
          <span>Summarize What I Missed</span>
        </button>

        {summary && (
          <div className="bg-blue-50 rounded-xl p-4 text-sm text-slate-700 border border-blue-100 max-h-48 overflow-y-auto whitespace-pre-wrap">
            <h4 className="font-bold mb-2 flex items-center">
              <i className="fa-solid fa-list-check mr-2"></i> Quick Recap
            </h4>
            {summary}
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col space-y-4 overflow-hidden">
        <h3 className="font-bold text-slate-800 text-sm">Ask about these notes:</h3>
        
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
          {chatHistory.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No questions yet. Ask something like "What are the key formulas from today's math class?"</p>
          ) : (
            chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-slate-100 text-slate-700 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))
          )}
          {isLoading && !summary && <div className="text-xs text-blue-500 animate-pulse">Assistant is thinking...</div>}
        </div>

        <form onSubmit={handleAskQuestion} className="relative">
          <input 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a question..."
            className="w-full pl-4 pr-10 py-2 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button type="submit" className="absolute right-2 top-1.5 text-blue-600 hover:text-blue-700">
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AISummary;
