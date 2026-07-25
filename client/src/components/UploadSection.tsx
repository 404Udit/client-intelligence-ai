import React, { useState, useRef } from 'react';
import { Upload, FileText, Sparkles, Loader2, FileCode, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { parseUploadedFile } from '../services/api';

interface UploadSectionProps {
  conversationText: string;
  setConversationText: (text: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const SAMPLE_CONVERSATIONS = {
  standard: `Coach: Hi Sarah! Welcome to week 3 of your health check-in. How has your past week been feeling?

Client (Sarah): Hey Coach! It was a bit mixed. I managed to get 4 workouts in this week - 3 gym strength sessions and one 30-minute outdoor run on Thursday. My energy during workouts was super high!

Coach: That's awesome consistency on workouts! How did your nutrition and meal prepping go?

Client: I logged my meals for 5 days. Daily protein averaged around 110g. However, on Tuesday I was stuck in back-to-back work meetings and completely skipped lunch, so I ended up overeating pizza late at night.

Coach: Got it. And how about sleep and hydration?

Client: Hydration was good, drank about 2.5 liters of water daily. But sleep was rough - I only got around 5.5 hours per night because of heavy work stress and late night deadline emails. I'm feeling pretty fatigued by 3 PM every day.

Coach: I see. Work stress seems to be a major obstacle right now for your sleep and meal timing. Let's work on strategies for that!`,

  highStress: `Coach: Good morning Mark, checking in for our weekly review. How are you holding up?

Client (Mark): Honestly Coach, this week was brutal. I'm preparing for my final university exams and working night shifts. I slept less than 4 hours most nights.

Coach: I'm sorry to hear about the intense pressure Mark. Did you manage to get any physical activity or decent meals in?

Client: No gym at all. I was too exhausted to exercise. Nutrition was terrible—living on energy drinks, instant noodles, and fast food. I'm experiencing severe tension headaches and muscle stiffness in my shoulders.

Coach: Let's prioritize stress reduction and quick nutrient-dense meals right now before pushing hard exercises.`
};

export const UploadSection: React.FC<UploadSectionProps> = ({
  conversationText,
  setConversationText,
  onAnalyze,
  isLoading
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadError(null);
    try {
      const res = await parseUploadedFile(file);
      setConversationText(res.text);
      setUploadedFileName(res.filename);
    } catch (err: any) {
      setUploadError(err.response?.data?.error || err.message || 'Failed to extract text from file.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleLoadSample = (type: 'standard' | 'highStress') => {
    setConversationText(SAMPLE_CONVERSATIONS[type]);
    setUploadedFileName(type === 'standard' ? 'sample_weekly_checkin.txt' : 'sample_high_stress.txt');
    setUploadError(null);
  };

  const handleClear = () => {
    setConversationText('');
    setUploadedFileName(null);
    setUploadError(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4">
      
      {/* Intro Header Card */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Multi-Agent GenAI Analyzer</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50 tracking-tight">
              Analyze Client Conversation
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Upload a conversation document or paste chat transcripts. The 11-agent pipeline will extract grounded evidence, assess risks, and formulate coach recommendations.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Quick Test Samples:</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleLoadSample('standard')}
                type="button"
                className="px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/20 rounded-xl transition flex items-center gap-1.5"
              >
                <FileCode className="w-3.5 h-3.5" />
                Sample 1 (Weekly Check-in)
              </button>
              <button
                onClick={() => handleLoadSample('highStress')}
                type="button"
                className="px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/20 rounded-xl transition flex items-center gap-1.5"
              >
                <FileCode className="w-3.5 h-3.5" />
                Sample 2 (High Stress)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* File Upload Box */}
      <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Upload className="w-4 h-4 text-indigo-400" />
            Upload Document (TXT, PDF, DOCX, Markdown)
          </label>
          <span className="text-xs text-slate-400 font-medium">Auto-populates text area below</span>
        </div>

        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-700/80 hover:border-indigo-500/60 bg-slate-950/60 hover:bg-slate-900/90 rounded-xl p-6 text-center cursor-pointer transition group"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".txt,.pdf,.docx,.doc,.md,.markdown"
            className="hidden"
          />
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 text-indigo-400 py-3">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-sm font-semibold">Extracting plain text from document...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 bg-slate-800 group-hover:bg-indigo-600/20 rounded-full text-slate-400 group-hover:text-indigo-400 transition">
                <FileText className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium text-slate-200">
                Click to upload or drag & drop file here
              </p>
              <p className="text-xs text-slate-400">
                Supports <span className="text-slate-300 font-semibold">.txt</span>, <span className="text-slate-300 font-semibold">.pdf</span>, <span className="text-slate-300 font-semibold">.docx</span>, <span className="text-slate-300 font-semibold">.md</span>
              </p>
              {uploadedFileName && (
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-800/60 px-3 py-1 rounded-lg mt-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Extracted from: {uploadedFileName}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {uploadError && (
          <div className="flex items-center gap-2 p-3 text-xs font-medium bg-rose-950/70 border border-rose-800 text-rose-200 rounded-xl">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{uploadError}</span>
          </div>
        )}
      </div>

      {/* Textarea Input Section */}
      <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold text-slate-200">
            Conversation Text (Editable)
          </label>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span>{conversationText.length} characters</span>
            {conversationText && (
              <button
                onClick={handleClear}
                type="button"
                className="text-slate-400 hover:text-rose-400 transition flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                Clear
              </button>
            )}
          </div>
        </div>

        <textarea
          value={conversationText}
          onChange={(e) => setConversationText(e.target.value)}
          placeholder="Paste health coach vs client dialogue here, or select a sample above..."
          rows={11}
          className="w-full bg-slate-950/90 border border-slate-800 focus:border-indigo-500/80 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition resize-y font-mono leading-relaxed shadow-inner"
        />

        <div className="pt-2 flex justify-end">
          <button
            onClick={onAnalyze}
            disabled={isLoading || !conversationText.trim()}
            className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Running 11-Agent AI Pipeline...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Analyze Conversation</span>
              </>
            )}
          </button>
        </div>
      </div>

    </div>
  );
};
