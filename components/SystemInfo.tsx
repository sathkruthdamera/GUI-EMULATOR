import React, { useState, useEffect } from 'react';
import { SystemStats } from '../types';

const StatBar: React.FC<{ label: string; value: number; color: 'accent' | 'green' }> = ({ label, value, color }) => {
  const glowClass = color === 'accent' ? 'text-glow-accent' : 'text-glow';
  const bgClass = color === 'accent' ? 'bg-gray-300' : 'bg-green-400';
  const textColorClass = color === 'accent' ? 'text-gray-300' : 'text-green-400';
  
  return (
    <div className="mb-2">
      <div className={`flex justify-between text-xs mb-1 ${textColorClass} ${glowClass}`}>
        <span>{label}</span>
        <span>{value.toFixed(2)}%</span>
      </div>
      <div className="w-full bg-slate-700/50 h-2">
        <div className={bgClass} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
};

export const SystemInfo: React.FC = () => {
  const [stats, setStats] = useState<SystemStats>({
    cpu: 0,
    ram: 0,
    processes: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        cpu: Math.random() * 25 + 5, // Keep it plausibly low
        ram: Math.random() * 40 + 30,
        processes: Math.floor(Math.random() * 50) + 120,
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-sm p-2 h-full w-full overflow-auto scrollbar-thin">
      <StatBar label="CPU LOAD" value={stats.cpu} color="accent" />
      <StatBar label="MEM USAGE" value={stats.ram} color="green" />
      
      <div className="mt-4">
        <span className="text-green-400 text-glow">PROCESSES: </span>
        <span className="text-gray-300 text-glow-accent">{stats.processes}</span>
      </div>
       <div className="mt-2">
        <span className="text-green-400 text-glow">UPTIME: </span>
        <span className="text-gray-300 text-glow-accent">0d 0h 13m 37s</span>
      </div>
       <div className="mt-2">
        <span className="text-green-400 text-glow">KERNEL: </span>
        <span className="text-gray-300 text-glow-accent">6.9.0-myGUI-AI</span>
      </div>
    </div>
  );
};