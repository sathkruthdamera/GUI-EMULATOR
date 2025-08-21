import React from 'react';
import { KEYBOARD_LAYOUT } from '../constants';

export const Keyboard: React.FC = () => {
  return (
    <div className="p-2 flex flex-col items-center justify-center h-full">
      {KEYBOARD_LAYOUT.map((row, rowIndex) => (
        <div key={rowIndex} className="flex space-x-1 my-0.5">
          {row.map((key) => (
            <div
              key={key}
              className="w-10 h-10 flex items-center justify-center text-green-400 border border-green-400/50 bg-slate-800/50 hover:bg-green-400/20 hover:text-glow transition-all duration-200"
            >
              {key}
            </div>
          ))}
        </div>
      ))}
      <div className="flex space-x-1 my-0.5">
        <div className="w-64 h-10 flex items-center justify-center text-green-400 border border-green-400/50 bg-slate-800/50 hover:bg-green-400/20 hover:text-glow transition-all duration-200">
          SPACE
        </div>
      </div>
    </div>
  );
};