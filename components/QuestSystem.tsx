import React from 'react';
import type { Quest } from '../types';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

interface QuestSystemProps {
    quests: Quest[];
    onToggleQuest: (questId: string) => void;
}

const QuestSystem: React.FC<QuestSystemProps> = ({ quests, onToggleQuest }) => {
  const completedQuests = quests.filter(q => q.isCompleted).length;
  const totalQuests = quests.length;
  const progress = totalQuests > 0 ? (completedQuests / totalQuests) * 100 : 0;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 space-y-4">
      <h3 className="text-lg font-bold text-slate-800">Today's Quests</h3>
      
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-slate-500">Daily Progress</span>
          <span className="text-sm font-medium text-slate-500">{completedQuests} / {totalQuests}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div 
            className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-3">
        {quests.map(quest => (
          <div 
            key={quest.id} 
            onClick={() => onToggleQuest(quest.id)}
            className={`flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer ${quest.isCompleted ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 hover:bg-slate-100 border-slate-200'}`}
            role="checkbox"
            aria-checked={quest.isCompleted}
            tabIndex={0}
            onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && onToggleQuest(quest.id)}
          >
            <div>
              <ShieldCheckIcon className={`w-6 h-6 transition-colors ${quest.isCompleted ? 'text-emerald-500' : 'text-slate-400'}`} />
            </div>
            <div className="flex-1">
              <p className={`font-semibold transition-colors ${quest.isCompleted ? 'text-emerald-800 line-through' : 'text-slate-700'}`}>
                {quest.title}
              </p>
              <p className={`text-sm transition-colors ${quest.isCompleted ? 'text-emerald-600' : 'text-slate-500'}`}>
                {quest.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestSystem;