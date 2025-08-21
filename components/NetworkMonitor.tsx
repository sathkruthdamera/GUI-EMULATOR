import React, { useState, useEffect } from 'react';
import { NetworkStats } from '../types';

const ArrowUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline-block text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
);

const ArrowDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline-block text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
);


export const NetworkMonitor: React.FC = () => {
  const [stats, setStats] = useState<NetworkStats>({
    ip: '192.168.1.137',
    down: 0,
    up: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        down: Math.random() * 500 + 100,
        up: Math.random() * 50 + 10,
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-sm p-2 h-full w-full overflow-auto scrollbar-thin">
      <div>
        <span className="text-green-400 text-glow">INTERNAL IP: </span>
        <span className="text-gray-300 text-glow-accent">{stats.ip}</span>
      </div>
      <div className="mt-2">
        <span className="text-green-400 text-glow">STATUS: </span>
        <span className="text-green-400 text-glow">CONNECTED</span>
      </div>
      <div className="mt-4 flex justify-around">
        <div>
          <span className="text-green-400 text-glow">DOWN <ArrowDownIcon /></span>
          <div className="text-gray-300 text-glow-accent text-lg">{stats.down.toFixed(2)} Kb/s</div>
        </div>
        <div>
          <span className="text-green-400 text-glow">UP <ArrowUpIcon /></span>
          <div className="text-green-400 text-glow text-lg">{stats.up.toFixed(2)} Kb/s</div>
        </div>
      </div>
    </div>
  );
};