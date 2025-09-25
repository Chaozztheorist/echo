import React, { useState, useEffect, useCallback } from 'react';
import type { DailyData, WellnessAnalysis, Quest } from './types';
import { MOCK_DATA, STARTER_QUESTS } from './constants';
import { analyzeWellnessData } from './services/geminiService';

import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Notification from './components/Notification';
import DataSync from './components/DataSync';
import QuestSystem from './components/QuestSystem';
import DataInputForm from './components/DataInputForm';
import Chatbot from './components/Chatbot';

// Helper function to get random quests
const getRandomQuests = (): Quest[] => {
    const shuffled = [...STARTER_QUESTS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3).map((quest, index) => ({
        ...quest,
        id: `quest-${Date.now()}-${index}`,
        isCompleted: false,
    }));
};


function App() {
  const [historyData, setHistoryData] = useState<DailyData[]>(MOCK_DATA);
  const [analysis, setAnalysis] = useState<WellnessAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; severity: 'warning' | 'critical' } | null>(null);
  const [quests, setQuests] = useState<Quest[]>([]);

  useEffect(() => {
    setQuests(getRandomQuests());
  }, []);

  useEffect(() => {
    if (!analysis) return;
    
    if (analysis.wellnessScore < 35) {
      setNotification({
        message: "Your wellness score is critically low. We strongly recommend speaking with a professional for support.",
        severity: 'critical'
      });
    } else if (analysis.wellnessScore <= 50) {
      setNotification({
        message: "Your wellness score is lower than usual. Focus on self-care and completing your quests to improve it.",
        severity: 'warning'
      });
    } else {
      setNotification(null);
    }

  }, [analysis]);
  
  const runAnalysis = useCallback(async (currentData: Omit<DailyData, 'day' | 'wellnessScore'>) => {
    setIsLoading(true);
    setError(null);
    setNotification(null);
    try {
      const questsCompleted = quests.filter(q => q.isCompleted).length;
      const totalQuests = quests.length;

      const result = await analyzeWellnessData(currentData, historyData, { questsCompleted, totalQuests });
      
      const todayData: DailyData = {
        ...currentData,
        day: `Day ${historyData.length + 1}`,
        wellnessScore: result.wellnessScore,
      };

      setHistoryData(prevData => [...prevData, todayData]);
      setAnalysis(result);
      setQuests(getRandomQuests()); // Generate new quests for the next day/session

    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [quests, historyData]);


  const handleSyncAndAnalyze = () => {
    const lastData = historyData[historyData.length - 1] || { screenTime: 6, sleepHours: 7, restingPulse: 70 };
    
    const syncedData = {
      screenTime: Math.max(0, parseFloat((lastData.screenTime + (Math.random() - 0.5) * 2).toFixed(1))),
      sleepHours: Math.max(0, parseFloat((lastData.sleepHours + (Math.random() - 0.5) * 1.5).toFixed(1))),
      restingPulse: Math.max(40, Math.round(lastData.restingPulse + (Math.random() - 0.5) * 5)),
    };
    runAnalysis(syncedData);
  };
  
  const handleToggleQuest = (questId: string) => {
    setQuests(prevQuests => 
        prevQuests.map(quest => 
            quest.id === questId ? { ...quest, isCompleted: !quest.isCompleted } : quest
        )
    );
  };


  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <Header />
      <Notification notification={notification} onClose={() => setNotification(null)} />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <Dashboard
              historyData={historyData}
              analysis={analysis}
              isLoading={isLoading}
              error={error}
            />
          </div>
          <div className="lg:col-span-1 lg:sticky lg:top-8 space-y-8">
            <Chatbot />
            <DataSync onSync={handleSyncAndAnalyze} isLoading={isLoading} />
            <DataInputForm
              onAnalyze={runAnalysis}
              isLoading={isLoading}
              historyData={historyData}
            />
            <QuestSystem quests={quests} onToggleQuest={handleToggleQuest} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
