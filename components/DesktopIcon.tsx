import React from 'react';

// --- SVG Icons for different apps ---

const TerminalIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="4 17 10 11 4 5"></polyline>
    <line x1="12" y1="19" x2="20" y2="19"></line>
  </svg>
);
const SystemInfoIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="3" y1="9" x2="21" y2="9"></line>
        <line x1="9" y1="21" x2="9" y2="9"></line>
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="var(--glow-color)" strokeWidth="1.5"></polyline>
    </svg>
);
const NetworkMonitorIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
        <path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        <path d="M16 16l-3-3-4 4 3-3" stroke="var(--glow-color)"></path>
    </svg>
);
const FileSystemIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill="rgba(74, 222, 128, 0.1)"></path>
    </svg>
);
const GlobeIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
);
const KeyboardIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2"></rect>
        <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M10 14h4M18 14h.01"></path>
    </svg>
);
const Db2Icon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
        <line x1="12" y1="5" x2="12" y2="22" stroke="var(--glow-color)" strokeWidth="1.5"></line>
    </svg>
);
const As400Icon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" fill="rgba(74, 222, 128, 0.1)"></rect>
        <path d="M6 8h2m-2 4h4"></path>
        <path d="M8 21h8"></path>
        <path d="M12 17v4"></path>
    </svg>
);
const TextEditorIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="rgba(74, 222, 128, 0.1)"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
);
const CalculatorIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2" fill="rgba(74, 222, 128, 0.1)"></rect>
        <line x1="8" y1="6" x2="16" y2="6"></line>
        <line x1="12" y1="10" x2="12" y2="18"></line>
        <line x1="8" y1="14" x2="16" y2="14"></line>
    </svg>
);
const SettingsIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
);

const GeminiAssistantIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3L14.34 8.66L20 10L15.5 14.5L17.2 21L12 17.77L6.8 21L8.5 14.5L4 10L9.66 8.66L12 3z" fill="rgba(74, 222, 128, 0.2)"></path>
        <path d="M12 3v14.77" stroke="var(--glow-color)"></path>
        <path d="M20 10h-8.34" stroke="var(--glow-color)"></path>
        <path d="M4 10h8.34" stroke="var(--glow-color)"></path>
        <path d="M17.2 21l-5.2-3.23"></path>
        <path d="M6.8 21l5.2-3.23"></path>
    </svg>
);

const CohereIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M12.5 15.5C14.1569 15.5 15.5 14.1569 15.5 12.5C15.5 10.8431 14.1569 9.5 12.5 9.5C10.8431 9.5 9.5 10.8431 9.5 12.5" stroke="var(--glow-color)" strokeWidth="1.5" />
        <path d="M21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21" strokeLinecap="round"/>
    </svg>
);


const ICONS: Record<string, React.FC> = {
    terminal: TerminalIcon,
    system: SystemInfoIcon,
    network: NetworkMonitorIcon,
    files: FileSystemIcon,
    geoscan: GlobeIcon,
    keyboard: KeyboardIcon,
    db2: Db2Icon,
    as400: As400Icon,
    editor: TextEditorIcon,
    calculator: CalculatorIcon,
    settings: SettingsIcon,
    gemini: GeminiAssistantIcon,
    cohere: CohereIcon,
};


interface DesktopIconProps {
  label: string;
  id: string;
  onClick: () => void;
}

export const DesktopIcon: React.FC<DesktopIconProps> = ({ label, id, onClick }) => {
  const IconComponent = ICONS[id] || TerminalIcon;
  return (
    <button
      onClick={onClick}
      className="w-28 h-24 flex flex-col items-center justify-center text-center p-2 rounded hover:bg-[var(--glow-color)]/10 cursor-pointer transition-colors duration-200"
      aria-label={`Open ${label}`}
    >
      <div className="text-[var(--glow-color)] text-glow">
        <IconComponent />
      </div>
      <span className="text-white mt-1 text-xs">{label}</span>
    </button>
  );
};