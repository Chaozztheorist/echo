
import React from 'react';

interface WellnessScoreProps {
  score: number | undefined;
  isLoading: boolean;
}

const WellnessScore: React.FC<WellnessScoreProps> = ({ score, isLoading }) => {
  const circumference = 2 * Math.PI * 52; // 2 * pi * radius
  const offset = score ? circumference - (score / 100) * circumference : circumference;

  const getColor = () => {
    if (score === undefined) return 'stroke-slate-300';
    if (score >= 75) return 'stroke-emerald-500';
    if (score >= 50) return 'stroke-yellow-500';
    return 'stroke-rose-500';
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 flex flex-col items-center justify-center h-full">
      <h3 className="text-lg font-semibold text-slate-700 mb-4">Wellness Score</h3>
      <div className="relative w-40 h-40">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="animate-spin h-10 w-10 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        ) : (
          <>
            <svg className="w-full h-full" viewBox="0 0 120 120">
              <circle
                className="stroke-current text-slate-200"
                strokeWidth="10"
                fill="transparent"
                r="52"
                cx="60"
                cy="60"
              />
              <circle
                className={`transform -rotate-90 origin-center transition-all duration-1000 ease-out ${getColor()}`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                fill="transparent"
                r="52"
                cx="60"
                cy="60"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {score !== undefined ? (
                <>
                  <span className="text-4xl font-bold text-slate-800">{score}</span>
                  <span className="text-sm text-slate-500">/ 100</span>
                </>
              ) : (
                 <span className="text-3xl font-bold text-slate-400">--</span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WellnessScore;
