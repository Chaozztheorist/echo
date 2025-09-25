
import React from 'react';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrainCircuitIcon className="h-8 w-8 text-indigo-600" />
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Echo <span className="text-indigo-500 font-light">Digital Twin</span>
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;