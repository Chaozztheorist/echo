import React from 'react';
import type { DailyData, WellnessAnalysis } from '../types';
import WellnessScore from './WellnessScore';
import DataChart from './DataChart';
import InsightsPanel from './InsightsPanel';
import CounselorList from './CounselorList';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface DashboardProps {
  historyData: DailyData[];
  analysis: WellnessAnalysis | null;
  isLoading: boolean;
  error: string | null;
}

const Dashboard: React.FC<DashboardProps> = ({ historyData, analysis, isLoading, error }) => {
  const showInitialState = !isLoading && !analysis && !error;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
           <WellnessScore score={analysis?.wellnessScore} isLoading={isLoading} />
        </div>
        <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50">
           <h3 className="text-lg font-semibold text-slate-700 mb-4">Wellness Trends</h3>
           <DataChart data={historyData} />
        </div>
      </div>
      
      {showInitialState && (
        <div className="bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 text-center">
          <div className="flex justify-center mb-4">
            <BrainCircuitIcon className="h-12 w-12 text-indigo-300" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Welcome to Echo</h2>
          <p className="text-slate-500 mt-2 max-w-md mx-auto">
            Your personal digital twin for wellness. Sync your device or enter your data manually to get started and receive AI-powered insights.
          </p>
        </div>
      )}

      {(isLoading || error || analysis) && (
         <InsightsPanel analysis={analysis} isLoading={isLoading} error={error} />
      )}
      
      {analysis && analysis.wellnessScore < 50 && !isLoading && (
        <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 space-y-4">
            <h3 className="text-lg font-semibold text-slate-700">Recommended Support</h3>
            <p className="text-sm text-slate-500">
                Based on your recent analysis, connecting with a professional could be beneficial. Here are some specialists who can help.
            </p>
            <CounselorList />
        </div>
      )}

    </div>
  );
};

export default Dashboard;
