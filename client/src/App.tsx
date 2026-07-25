import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { UploadSection } from './components/UploadSection';
import { Dashboard } from './components/Dashboard';
import { analyzeConversationApi } from './services/api';
import { ClientIntelligenceReport } from './types/report';
import { AlertCircle } from 'lucide-react';

export function App() {
  const [conversationText, setConversationText] = useState<string>('');
  const [report, setReport] = useState<ClientIntelligenceReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!conversationText.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeConversationApi(conversationText);
      setReport(data);
    } catch (err: any) {
      console.error('Analysis failed:', err);
      const msg = err.response?.data?.details?.detail || err.response?.data?.error || err.message || 'Failed to analyze conversation.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6">
        {error && (
          <div className="mb-6 max-w-4xl mx-auto p-4 bg-rose-950/70 border border-rose-800 rounded-2xl flex items-start gap-3 text-rose-200 shadow-xl">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <span className="font-bold block text-rose-100">Analysis Request Error</span>
              <p className="text-slate-300 text-xs">{error}</p>
            </div>
          </div>
        )}

        {report ? (
          <Dashboard report={report} onReset={handleReset} />
        ) : (
          <UploadSection
            conversationText={conversationText}
            setConversationText={setConversationText}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        )}
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/90 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-300">Client Intelligence Analyzer</span>
            <span className="text-slate-600">•</span>
            <span>Ground-Truth Evidence Engine</span>
          </div>
          <span className="text-slate-400">GenAI Multi-Agent Pipeline &copy; {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
