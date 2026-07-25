import React from 'react';
import { ClientIntelligenceReport } from '../types/report';
import { InsightCard } from './InsightCard';
import {
  Utensils,
  Dumbbell,
  Moon,
  Droplet,
  HeartPulse,
  TrendingUp,
  AlertOctagon,
  ShieldAlert,
  CheckSquare,
  ArrowLeft,
  Calendar,
  Sparkles,
  Layers,
  BrainCircuit,
  Compass
} from 'lucide-react';

interface DashboardProps {
  report: ClientIntelligenceReport;
  onReset: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ report, onReset }) => {
  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-16 py-4">
      
      {/* Top Header Navigation & Meta */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition mb-3 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            Analyze Another Conversation
          </button>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-50 tracking-tight flex items-center gap-3">
            Client Intelligence Dashboard
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Verified findings extracted by 11 domain agents with ground-truth evidence grounding.
          </p>
        </div>

        {report.metadata && (
          <div className="flex items-center gap-3 text-xs bg-slate-900/90 border border-slate-800 px-4 py-2.5 rounded-2xl text-slate-300 shadow">
            <Calendar className="w-4 h-4 text-indigo-400 shrink-0" />
            <div>
              <span className="text-slate-100 font-bold block">{report.metadata.parsedMessageCount} Dialogue Messages Analyzed</span>
              <span className="text-[11px] text-slate-400">{report.metadata.llmModelUsed}</span>
            </div>
          </div>
        )}
      </div>

      {/* Weekly Executive Summary Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden border-l-4 border-l-indigo-500 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-100">Weekly Executive Synthesis</h3>
        </div>
        <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
          {report.weeklySummary}
        </p>
      </div>

      {/* Section 1: Core Health & Physical Intelligence */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-slate-200 border-b border-slate-800/60 pb-2">
          <BrainCircuit className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-bold tracking-tight">Core Health & Physical Intelligence</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Nutrition */}
          <InsightCard
            title="Nutrition & Macros"
            icon={<Utensils className="w-5 h-5 text-emerald-400" />}
            data={report.nutrition}
          />

          {/* Exercise */}
          <InsightCard
            title="Physical Activity"
            icon={<Dumbbell className="w-5 h-5 text-sky-400" />}
            data={report.exercise}
          />

          {/* Sleep */}
          <InsightCard
            title="Sleep & Rest Quality"
            icon={<Moon className="w-5 h-5 text-purple-400" />}
            data={report.sleep}
          />

          {/* Hydration */}
          <InsightCard
            title="Hydration Intake"
            icon={<Droplet className="w-5 h-5 text-cyan-400" />}
            data={report.hydration}
          />

          {/* Symptoms */}
          <InsightCard
            title="Symptoms & Wellbeing"
            icon={<HeartPulse className="w-5 h-5 text-rose-400" />}
            data={report.symptoms}
          />
        </div>
      </div>

      {/* Section 2: Behavioral Inference & Risk Assessment */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-slate-200 border-b border-slate-800/60 pb-2">
          <Layers className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-bold tracking-tight">Behavioral Inference & Risk Assessment</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Engagement Level (AI Inference) */}
          <InsightCard
            title="Engagement Level"
            icon={<TrendingUp className="w-5 h-5 text-indigo-400" />}
            data={report.engagement}
          />

          {/* Key Barriers */}
          <InsightCard
            title="Lifestyle Barriers"
            icon={<AlertOctagon className="w-5 h-5 text-amber-400" />}
            data={report.barriers}
          />

          {/* Risk Flags */}
          <InsightCard
            title="Safety & Risk Flags"
            icon={<ShieldAlert className="w-5 h-5 text-rose-400" />}
            data={report.risks}
            extraContent={
              report.risks.riskFlags && report.risks.riskFlags.length > 0 ? (
                <div className="space-y-2 mt-2">
                  {report.risks.riskFlags.map((risk, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-950 border border-slate-800/90 rounded-xl text-xs flex flex-col gap-1.5 shadow-inner"
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-slate-100">{risk.flag}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                          risk.severity === 'High' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                          risk.severity === 'Medium' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                          'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                        }`}>
                          {risk.severity} Severity
                        </span>
                      </div>
                      {risk.evidence && (
                        <p className="text-slate-400 italic text-[11px] font-mono border-l-2 border-slate-700 pl-2">
                          "{risk.evidence}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : undefined
            }
          />
        </div>
      </div>

      {/* Section 3: Actionable Coaching Plan */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-slate-200 border-b border-slate-800/60 pb-2">
          <Compass className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-bold tracking-tight">Actionable Coaching Recommendations</h3>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <InsightCard
            title="Personalized Next Steps for Coach Check-in"
            icon={<CheckSquare className="w-5 h-5 text-emerald-400" />}
            data={report.recommendations}
            extraContent={
              report.recommendations.actions && report.recommendations.actions.length > 0 ? (
                <div className="space-y-2 mt-3 text-xs">
                  {report.recommendations.actions.map((action, idx) => (
                    <div key={idx} className="p-3 bg-slate-950/90 border border-slate-800 rounded-xl text-slate-100 font-medium flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-[11px] shrink-0">
                        {idx + 1}
                      </span>
                      <span className="mt-0.5 leading-relaxed">{action}</span>
                    </div>
                  ))}
                </div>
              ) : undefined
            }
          />
        </div>
      </div>

    </div>
  );
};
