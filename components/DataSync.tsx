import React from 'react';
import { SyncIcon } from './icons/SyncIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';

interface DataSyncProps {
  onSync: () => void;
  isLoading: boolean;
}

const DataSync: React.FC<DataSyncProps> = ({ onSync, isLoading }) => {
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 space-y-4">
        <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">Device Sync</h3>
        </div>
        <p className="text-sm text-slate-500">
            Automatically import today's data from your connected devices and run the wellness analysis.
        </p>
        <button
            onClick={onSync}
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
                    <SyncIcon className="h-5 w-5" />
                    <span>Sync & Analyze</span>
                </>
            )}
        </button>
    </div>
  );
};

export default DataSync;