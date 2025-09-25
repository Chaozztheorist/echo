import React, { useState, useEffect } from 'react';
import type { DailyData } from '../types';
import { LoadingSpinner } from './icons/LoadingSpinner';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface DataInputFormProps {
  onAnalyze: (data: Omit<DailyData, 'day' | 'wellnessScore'>) => void;
  isLoading: boolean;
  historyData: DailyData[];
}

const DataInputForm: React.FC<DataInputFormProps> = ({ onAnalyze, isLoading, historyData }) => {
  const latestData = historyData.length > 0 ? historyData[historyData.length - 1] : { screenTime: 5, sleepHours: 7, restingPulse: 70 };
  
  const [screenTime, setScreenTime] = useState(latestData.screenTime);
  const [sleepHours, setSleepHours] = useState(latestData.sleepHours);
  const [restingPulse, setRestingPulse] = useState(latestData.restingPulse);

  useEffect(() => {
    const latest = historyData.length > 0 ? historyData[historyData.length - 1] : { screenTime: 5, sleepHours: 7, restingPulse: 70 };
    setScreenTime(latest.screenTime);
    setSleepHours(latest.sleepHours);
    setRestingPulse(latest.restingPulse);
  }, [historyData]);


  const handleAnalysis = () => {
    const currentDayData = { screenTime, sleepHours, restingPulse };
    onAnalyze(currentDayData);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50">
       <details>
        <summary className="text-lg font-bold text-slate-800 cursor-pointer list-outside">
          Manual Entry
          <p className="text-sm text-slate-500 font-normal mt-1">
            Manually enter or adjust today's data as a fallback.
          </p>
        </summary>
        <div className="space-y-6 mt-6 pt-6 border-t border-slate-200">
            <div className="space-y-4">
              <div>
                <label htmlFor="screenTime" className="block text-sm font-medium text-slate-600 mb-1">Screen Time (hours)</label>
                <input type="range" id="screenTime" min="0" max="16" step="0.5" value={screenTime} onChange={(e) => setScreenTime(parseFloat(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"/>
                <div className="text-center font-semibold text-indigo-600 mt-1">{screenTime.toFixed(1)} hrs</div>
              </div>
              <div>
                <label htmlFor="sleepHours" className="block text-sm font-medium text-slate-600 mb-1">Sleep (hours)</label>
                <input type="range" id="sleepHours" min="0" max="12" step="0.5" value={sleepHours} onChange={(e) => setSleepHours(parseFloat(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-500"/>
                <div className="text-center font-semibold text-teal-600 mt-1">{sleepHours.toFixed(1)} hrs</div>
              </div>
              <div>
                <label htmlFor="restingPulse" className="block text-sm font-medium text-slate-600 mb-1">Resting Pulse (bpm)</label>
                <input type="range" id="restingPulse" min="40" max="120" step="1" value={restingPulse} onChange={(e) => setRestingPulse(parseInt(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-500"/>
                <div className="text-center font-semibold text-rose-600 mt-1">{restingPulse} bpm</div>
              </div>
            </div>
            
            <button 
              onClick={handleAnalysis}
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner className="h-5 w-5" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <BrainCircuitIcon className="h-5 w-5" />
                  <span>Analyze Wellness</span>
                </>
              )}
            </button>
        </div>
      </details>
    </div>
  );
};

export default DataInputForm;