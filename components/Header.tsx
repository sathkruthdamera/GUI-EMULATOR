import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  return (
    <header className="w-full text-[var(--glow-color)] p-2 flex justify-between items-center bg-gray-900/50 border-b border-[var(--glow-color)]/30">
      <div className="text-glow text-lg">myGUI :: Gemini Edition</div>
      <div className="flex items-center space-x-4">
        <span className="text-[var(--glow-color)] text-glow">STATUS: OPERATIONAL</span>
        <span className="text-xl text-glow">{formattedTime}</span>
      </div>
    </header>
  );
};
