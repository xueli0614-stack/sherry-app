import React, { useState } from 'react';
import { generatePersona } from './services/geminiService';
import { GenerationState } from './types';
import { PersonaDisplay } from './components/PersonaDisplay';
import { Search, Sparkles, Brain } from './components/Icons';

export default function App() {
  const [query, setQuery] = useState('');
  const [state, setState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    data: null,
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setState({ isLoading: true, error: null, data: null });

    try {
      const data = await generatePersona(query);
      setState({ isLoading: false, error: null, data });
    } catch (err) {
      setState({
        isLoading: false,
        error: "暂时无法分析该产品。请检查您的网络连接或尝试其他关键词。",
        data: null
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Navigation / Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-700">
                <Brain className="w-6 h-6" />
                <span className="font-bold text-lg tracking-tight">Insight<span className="text-indigo-400">Labs</span></span>
            </div>
            <div className="text-xs font-medium text-slate-400 uppercase tracking-widest hidden sm:block">
                UX 研究助手
            </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 md:px-6 pt-12">
        
        {/* Hero / Input Section */}
        <div className={`transition-all duration-700 ease-in-out ${state.data ? 'mb-10' : 'min-h-[60vh] flex flex-col justify-center'}`}>
          
          {!state.data && !state.isLoading && (
             <div className="text-center mb-10 space-y-4">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  深度解读您的用户。
                </h1>
                <p className="text-lg text-slate-500 max-w-xl mx-auto">
                  输入产品名称，AI 将即刻为您生成深度心理画像、核心动机分析及痛点洞察。
                </p>
             </div>
          )}

          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto w-full group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className={`h-6 w-6 transition-colors duration-300 ${state.isLoading ? 'text-indigo-400 animate-pulse' : 'text-slate-400 group-focus-within:text-indigo-600'}`} />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-5 bg-white border border-slate-200 rounded-2xl text-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              placeholder="例如：Notion, 特斯拉, 瑞幸咖啡..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={state.isLoading}
            />
            <button
              type="submit"
              disabled={!query.trim() || state.isLoading}
              className="absolute right-2 top-2 bottom-2 bg-indigo-600 text-white px-6 rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {state.isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>分析中</span>
                </>
              ) : (
                <>
                  <span>生成画像</span>
                  <Sparkles size={16} />
                </>
              )}
            </button>
          </form>

          {/* Error Message */}
          {state.error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-center text-sm animate-fade-in">
              {state.error}
            </div>
          )}
        </div>

        {/* Loading Skeleton */}
        {state.isLoading && !state.data && (
           <div className="w-full max-w-4xl mx-auto space-y-6 animate-pulse mt-8">
             <div className="h-48 bg-slate-200 rounded-2xl w-full"></div>
             <div className="h-20 bg-slate-200 rounded-lg w-full"></div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-48 bg-slate-200 rounded-xl"></div>
                <div className="h-48 bg-slate-200 rounded-xl"></div>
                <div className="h-48 bg-slate-200 rounded-xl"></div>
                <div className="h-48 bg-slate-200 rounded-xl"></div>
             </div>
           </div>
        )}

        {/* Result Display */}
        {state.data && (
          <div className="pb-12">
            <PersonaDisplay data={state.data} />
            <div className="mt-12 text-center">
              <button 
                onClick={() => {
                  setQuery('');
                  setState({ isLoading: false, error: null, data: null });
                }}
                className="text-slate-400 hover:text-indigo-600 text-sm font-medium transition-colors"
              >
                分析另一个产品
              </button>
            </div>
          </div>
        )}

      </main>
      
      {/* Styles for simple animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
}