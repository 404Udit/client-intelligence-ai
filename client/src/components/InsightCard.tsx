import React, { useState } from 'react';
import { InsightSection, ConfidenceLevel, InformationType, ReviewStatus } from '../types/report';
import { ChevronDown, ChevronUp, Check, X, Edit3, Quote } from 'lucide-react';

interface InsightCardProps {
  title: string;
  icon: React.ReactNode;
  data: InsightSection;
  extraContent?: React.ReactNode;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  title,
  icon,
  data,
  extraContent
}) => {
  const [showEvidence, setShowEvidence] = useState(false);
  const [reviewStatus, setReviewStatus] = useState<ReviewStatus>('Pending');
  const [isEditing, setIsEditing] = useState(false);
  const [editedSummary, setEditedSummary] = useState(data?.summary || '');

  const getConfidenceBadge = (conf: ConfidenceLevel) => {
    switch (conf) {
      case 'High':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
      case 'Low':
      default:
        return 'bg-rose-500/10 text-rose-300 border-rose-500/30';
    }
  };

  const getInfoTypeBadge = (infoType: InformationType) => {
    switch (infoType) {
      case 'Confirmed Fact':
        return 'bg-sky-500/10 text-sky-300 border-sky-500/30';
      case 'Client Reported':
        return 'bg-purple-500/10 text-purple-300 border-purple-500/30';
      case 'AI Inference':
        return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30';
      case 'Missing / Unavailable':
      default:
        return 'bg-slate-800/80 text-slate-400 border-slate-700/60';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between space-y-4 transition-all duration-200">
      
      {/* Card Header */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-slate-800/90 border border-slate-700/60 rounded-xl text-indigo-400">
              {icon}
            </div>
            <h3 className="font-bold text-slate-100 text-base tracking-tight">{title}</h3>
          </div>

          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getConfidenceBadge(data.confidence)}`}>
            {data.confidence} Conf.
          </span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${getInfoTypeBadge(data.informationType)}`}>
            {data.informationType}
          </span>
          {reviewStatus !== 'Pending' && (
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
              reviewStatus === 'Approve' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' :
              reviewStatus === 'Reject' ? 'bg-rose-500/20 text-rose-400 border-rose-500/40' :
              'bg-amber-500/20 text-amber-400 border-amber-500/40'
            }`}>
              {reviewStatus}d
            </span>
          )}
        </div>
      </div>

      {/* Card Summary / Text Body */}
      <div className="text-sm text-slate-200 leading-relaxed font-normal">
        {isEditing ? (
          <div className="space-y-2">
            <textarea
              value={editedSummary}
              onChange={(e) => setEditedSummary(e.target.value)}
              className="w-full bg-slate-950 border border-indigo-500 rounded-xl p-3 text-sm text-slate-100 focus:outline-none font-sans"
              rows={3}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 text-xs font-semibold bg-slate-800 text-slate-300 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setReviewStatus('Edit');
                }}
                className="px-3 py-1 text-xs font-semibold bg-indigo-600 text-white rounded-lg"
              >
                Save Edit
              </button>
            </div>
          </div>
        ) : (
          <p className="bg-slate-950/40 border border-slate-800/60 p-3 rounded-xl text-slate-200">
            {editedSummary}
          </p>
        )}

        {extraContent && <div className="mt-3">{extraContent}</div>}
      </div>

      {/* Evidence Accordion */}
      {data.evidence && data.evidence.length > 0 && (
        <div className="border-t border-slate-800/80 pt-3">
          <button
            onClick={() => setShowEvidence(!showEvidence)}
            className="w-full flex items-center justify-between text-xs font-semibold text-slate-400 hover:text-indigo-400 transition py-1"
          >
            <span className="flex items-center gap-1.5">
              <Quote className="w-3.5 h-3.5 text-indigo-400" />
              Supporting Evidence ({data.evidence.length})
            </span>
            {showEvidence ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>

          {showEvidence && (
            <div className="mt-2 space-y-2 text-xs text-slate-200">
              {data.evidence.map((quote, idx) => (
                <div key={idx} className="p-2.5 bg-slate-950/80 border-l-2 border-indigo-500 rounded-r-xl font-mono text-[11px] leading-relaxed italic text-slate-300">
                  "{quote}"
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Human Review Action Controls */}
      <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between text-xs">
        <span className="text-slate-400 font-semibold text-[11px]">Human Review:</span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setReviewStatus('Approve')}
            className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 font-semibold text-xs transition ${
              reviewStatus === 'Approve'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                : 'bg-slate-800/80 text-emerald-400 border-emerald-900/40 hover:bg-emerald-950/60'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            Approve
          </button>
          <button
            onClick={() => setIsEditing(true)}
            className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 font-semibold text-xs transition ${
              reviewStatus === 'Edit'
                ? 'bg-amber-600 text-white border-amber-500 shadow'
                : 'bg-slate-800/80 text-amber-400 border-amber-900/40 hover:bg-amber-950/60'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit
          </button>
          <button
            onClick={() => setReviewStatus('Reject')}
            className={`px-2.5 py-1 rounded-lg border flex items-center gap-1 font-semibold text-xs transition ${
              reviewStatus === 'Reject'
                ? 'bg-rose-600 text-white border-rose-500 shadow'
                : 'bg-slate-800/80 text-rose-400 border-rose-900/40 hover:bg-rose-950/60'
            }`}
          >
            <X className="w-3.5 h-3.5" />
            Reject
          </button>
        </div>
      </div>

    </div>
  );
};
