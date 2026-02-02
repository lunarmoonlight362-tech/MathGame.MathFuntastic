import React from 'react';
import { Castle, Trees } from 'lucide-react';
import { MAX_LEVELS } from '../constants';

interface ProgressBarProps {
  currentLevel: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentLevel }) => {
  const progress = (currentLevel / MAX_LEVELS) * 100;

  return (
    <div className="absolute top-2 right-3 md:top-4 md:right-10 w-24 md:w-56 z-10">
      <div className="flex justify-between text-textmain font-bold text-[8px] md:text-[10px] mb-0.5 font-sans">
        <span className="flex items-center gap-0.5 text-green-600"><Trees size={10} className="md:w-3 md:h-3"/> Start</span>
        <span className="flex items-center gap-0.5 text-purple-600">Istana <Castle size={10} className="md:w-3 md:h-3"/></span>
      </div>
      
      <div className="h-1.5 md:h-2.5 w-full bg-white rounded-full border border-primary overflow-hidden relative shadow-sm">
        <div 
          className="h-full bg-gradient-to-r from-secondary to-primary transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
        {/* Divider lines for levels */}
        <div className="absolute inset-0 flex justify-between px-1">
            {Array.from({length: 9}).map((_, i) => (
                <div key={i} className="w-[0.5px] h-full bg-white/50"></div>
            ))}
        </div>
      </div>
      <div className="w-full text-center mt-0.5">
        <div className="text-[8px] md:text-[10px] text-primary font-bold bg-white/80 rounded-full px-2 py-0.5 inline-block shadow-sm">
            Menuju Istana
        </div>
      </div>
    </div>
  );
};