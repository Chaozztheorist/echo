
import React from 'react';
import { MOCK_COUNSELORS } from '../constants';

const CounselorList: React.FC = () => {
  return (
    <div className="space-y-4">
      {MOCK_COUNSELORS.map(counselor => (
        <div key={counselor.id} className="flex items-start gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <img src={counselor.imageUrl} alt={counselor.name} className="w-20 h-20 rounded-full object-cover" />
          <div className="flex-1">
            <h4 className="font-bold text-slate-800">{counselor.name}</h4>
            <p className="text-sm font-medium text-indigo-600">{counselor.specialty}</p>
            <p className="text-sm text-slate-600 mt-1">{counselor.bio}</p>
          </div>
          <button className="bg-indigo-100 text-indigo-700 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-indigo-200 transition-colors self-center">
            Book a Session
          </button>
        </div>
      ))}
    </div>
  );
};

export default CounselorList;
