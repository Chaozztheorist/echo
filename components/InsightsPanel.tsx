import React from 'react';
import type { WellnessAnalysis } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { LightBulbIcon } from './icons/LightBulbIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { UserCircleIcon } from './icons/UserCircleIcon';

interface InsightsPanelProps {
  analysis: WellnessAnalysis | null;
  isLoading: boolean;
  error: string | null;
}

const InsightCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-200">
    <div className="flex items-center gap-3 mb-2">
      {icon}
      <h4 className="font-semibold text-slate-700">{title}</h4>
    </div>
    <div className="pl-8 text-slate-600 text-sm space-y-1">
      {children}
    </div>
  </div>
);

const InsightsPanel: React.FC<InsightsPanelProps> = ({ analysis, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 text-center">
        <div className="animate-pulse flex flex-col items-center space-y-4">
           <div className="h-6 w-48 bg-slate-200 rounded-md"></div>
           <div className="h-4 w-full bg-slate-200 rounded-md"></div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full pt-4">
              <div className="h-24 bg-slate-200 rounded-xl"></div>
              <div className="h-24 bg-slate-200 rounded-xl"></div>
           </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-700 p-4 rounded-r-lg" role="alert">
        <p className="font-bold">Analysis Error</p>
        <p>{error}</p>
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-2">AI-Powered Analysis</h2>
        <p className="text-slate-500 mb-6 italic">"{analysis.scoreRationale}"</p>
      </div>

       <div className="bg-indigo-50 border-l-4 border-indigo-400 p-4 rounded-r-md">
         <div className="flex items-start gap-3">
            <UserCircleIcon className="w-8 h-8 text-indigo-500 flex-shrink-0 mt-1"/>
            <div>
                <h3 className="font-bold text-indigo-800">Digital Twin Assessment</h3>
                <p className="text-indigo-700">{analysis.behavioralSummary}</p>
            </div>
         </div>
       </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InsightCard title="Positive Observations" icon={<CheckCircleIcon className="w-5 h-5 text-emerald-500" />}>
          <ul className="list-disc list-inside">
            {analysis.positiveObservations.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </InsightCard>
        <InsightCard title="Areas for Improvement" icon={<XCircleIcon className="w-5 h-5 text-rose-500" />}>
          <ul className="list-disc list-inside">
            {analysis.areasForImprovement.map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </InsightCard>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
          <LightBulbIcon className="w-6 h-6 text-yellow-500" />
          Personalized Advice
        </h3>
        <div className="space-y-3">
          {analysis.personalizedAdvice.map((advice, index) => (
            <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-200/80">
              <h5 className="font-semibold text-slate-800">{advice.title}</h5>
              <p className="text-sm text-slate-600">{advice.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;