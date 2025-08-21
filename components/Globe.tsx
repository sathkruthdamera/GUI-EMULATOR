import React from 'react';

export const Globe: React.FC = () => {
  return (
    <div className="flex items-center justify-center overflow-hidden h-full w-full">
      <svg viewBox="0 0 200 200" className="w-full h-full">
        {/* Pulsing background */}
        <defs>
            <filter id="glow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        {/* Outer rings */}
        <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(74, 222, 128, 0.1)" strokeWidth="1" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(74, 222, 128, 0.2)" strokeWidth="1" />

        {/* Globe wireframe */}
        <circle cx="100" cy="100" r="50" fill="transparent" stroke="#4ade80" strokeWidth="1" filter="url(#glow)" />
        <ellipse cx="100" cy="100" rx="50" ry="20" stroke="#4ade80" strokeWidth="0.5" strokeDasharray="4" fill="none" >
           <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="30s" repeatCount="indefinite" />
        </ellipse>
         <ellipse cx="100" cy="100" rx="50" ry="40" stroke="#4ade80" strokeWidth="0.5" fill="none">
             <animateTransform attributeName="transform" type="rotate" from="360 100 100" to="0 100 100" dur="25s" repeatCount="indefinite" />
        </ellipse>
         <ellipse cx="100" cy="100" rx="20" ry="50" stroke="#4ade80" strokeWidth="0.5" fill="none">
             <animateTransform attributeName="transform" type="rotate" from="0 100 100" to="360 100 100" dur="20s" repeatCount="indefinite" />
        </ellipse>
        
        {/* Pulsing dots */}
        <circle cx="80" cy="90" r="2" fill="#d1d5db">
           <animate attributeName="r" values="1;3;1" dur="2s" repeatCount="indefinite" />
           <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="130" cy="110" r="2" fill="#00ff00">
           <animate attributeName="r" values="1;3;1" dur="3s" repeatCount="indefinite" begin="1s"/>
           <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" begin="1s"/>
        </circle>
      </svg>
    </div>
  );
};