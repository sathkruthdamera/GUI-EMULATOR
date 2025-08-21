import React from 'react';

const THEMES = [
  { name: 'myGUI Green', color: 'rgb(74 222 128)', accent: 'rgb(209 213 219)' },
  { name: 'Cyber Blue', color: 'rgb(59 130 246)', accent: 'rgb(147 197 253)' },
  { name: 'Amber', color: 'rgb(245 158 11)', accent: 'rgb(252 211 77)' },
  { name: 'Hot Pink', color: 'rgb(236 72 153)', accent: 'rgb(249 168 212)' },
  { name: 'Infrared', color: 'rgb(239 68 68)', accent: 'rgb(252 165 165)' },
];

const ThemeSwatch: React.FC<{ theme: typeof THEMES[0], onClick: () => void }> = ({ theme, onClick }) => (
  <button 
    onClick={onClick} 
    className="flex items-center space-x-4 p-2 rounded hover:bg-slate-700/50 w-full text-left transition-colors duration-200"
    aria-label={`Apply ${theme.name} theme`}
    >
    <div className="w-8 h-8 rounded-full border-2 border-slate-500" style={{ backgroundColor: theme.color }}></div>
    <span className="text-slate-200">{theme.name}</span>
  </button>
);

export const Settings: React.FC = () => {
  const applyTheme = (theme: typeof THEMES[0]) => {
    document.body.style.setProperty('--glow-color', theme.color);
    document.body.style.setProperty('--glow-color-accent', theme.accent);
  };

  return (
    <div className="p-4 h-full w-full flex flex-col text-slate-300 overflow-y-auto scrollbar-thin">
      <h3 className="text-[var(--glow-color)] text-glow text-lg shrink-0">Control Panel</h3>
      <p className="text-sm mt-1 mb-6 shrink-0">Select a new UI theme.</p>
      <div className="flex flex-col space-y-2">
        {THEMES.map(theme => (
          <ThemeSwatch key={theme.name} theme={theme} onClick={() => applyTheme(theme)} />
        ))}
      </div>
    </div>
  );
};
