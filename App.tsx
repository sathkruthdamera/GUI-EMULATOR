import React, { useState, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { Terminal } from './components/Terminal';
import { SystemInfo } from './components/SystemInfo';
import { NetworkMonitor } from './components/NetworkMonitor';
import { FileSystem } from './components/FileSystem';
import { Globe } from './components/Globe';
import { Keyboard } from './components/Keyboard';
import { Window } from './components/Window';
import { DesktopIcon } from './components/DesktopIcon';
import { Db2Client } from './components/Db2Client';
import { As400Terminal } from './components/As400Terminal';
import { TextEditor } from './components/TextEditor';
import { Calculator } from './components/Calculator';
import { Settings } from './components/Settings';
import { GeminiAssistant } from './components/Panel';
import { CohereCommandR } from './components/CohereCommandR';


// --- App Definitions ---
const APPS = [
  { id: 'terminal', title: 'Terminal', component: Terminal, width: 700, height: 500 },
  { id: 'gemini', title: 'Gemini Assistant', component: GeminiAssistant, width: 600, height: 650 },
  { id: 'system', title: 'System Monitor', component: SystemInfo, width: 350, height: 300 },
  { id: 'network', title: 'Network Status', component: NetworkMonitor, width: 350, height: 250 },
  { id: 'files', title: 'File Explorer', component: FileSystem, width: 350, height: 400 },
  { id: 'geoscan', title: 'GeoScanner', component: Globe, width: 400, height: 400 },
  { id: 'db2', title: 'DB2 Client', component: Db2Client, width: 500, height: 350 },
  { id: 'as400', title: 'AS/400 Mainframe', component: As400Terminal, width: 600, height: 400 },
  { id: 'editor', title: 'myPad Editor', component: TextEditor, width: 600, height: 450 },
  { id: 'calculator', title: 'Calculator', component: Calculator, width: 320, height: 440 },
  { id: 'settings', title: 'Control Panel', component: Settings, width: 350, height: 320 },
  { id: 'cohere', title: 'C4AI Command R+', component: CohereCommandR, width: 900, height: 700 },
  { id: 'keyboard', title: 'On-Screen Keyboard', component: Keyboard, width: 500, height: 240 },
];

// --- Window State ---
interface WindowState {
  id: string;
  title: string;
  component: React.FC;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  lastPosition?: { x: number; y: number };
  lastSize?: { width: number; height: number };
}

const Scanlines = () => (
  <div className="fixed inset-0 pointer-events-none z-50" style={{
    backgroundImage: 'linear-gradient(rgba(18, 18, 18, 0.3) 1px, transparent 1px)',
    backgroundSize: '1px 3px'
  }}></div>
);

const TaskbarItem: React.FC<{ title: string; onClick: () => void }> = ({ title, onClick }) => (
    <button onClick={onClick} className="px-3 py-1 text-sm text-white bg-slate-700/50 hover:bg-green-500/50 border-t-2 border-transparent hover:border-green-400 flex items-center space-x-2 h-full transition-colors duration-200">
        <span>{title}</span>
    </button>
);


const App: React.FC = () => {
  const initialWindows = APPS.reduce((acc, app, index) => {
    acc[app.id] = {
      id: app.id,
      title: app.title,
      component: app.component,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      position: { x: 60 + index * 30, y: 60 + index * 30 },
      size: { width: app.width, height: app.height },
      zIndex: 10 + index,
    };
    return acc;
  }, {} as Record<string, WindowState>);

  const [windows, setWindows] = useState<Record<string, WindowState>>(initialWindows);
  const [activeZIndex, setActiveZIndex] = useState(10 + APPS.length);

  const focusWindow = useCallback((id: string) => {
    // Only bring to front if it's not already the top window
    if (windows[id].zIndex < activeZIndex - 1) {
      setWindows(prev => ({
        ...prev,
        [id]: { ...prev[id], zIndex: activeZIndex },
      }));
      setActiveZIndex(prev => prev + 1);
    }
  }, [windows, activeZIndex]);

  const openWindow = useCallback((id: string) => {
    setWindows(prev => {
      const newWindows = { ...prev };
      const win = newWindows[id];
      // If minimized, restore it. Otherwise, open it.
      if (win.isMinimized) {
        win.isMinimized = false;
        win.zIndex = activeZIndex;
        setActiveZIndex(p => p + 1);
      } else {
        win.isOpen = true;
        win.zIndex = activeZIndex;
        setActiveZIndex(p => p + 1);
      }
      return newWindows;
    });
     // Focus the window when opening or restoring
    focusWindow(id);
  }, [activeZIndex, focusWindow]);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMinimized: false, isMaximized: false },
    }));
  }, []);
  
  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
  }, []);

  const toggleMaximizeWindow = useCallback((id: string) => {
    setWindows(prev => {
        const win = prev[id];
        const newWindows = { ...prev };
        if (win.isMaximized) {
            // Restore
            newWindows[id] = {
                ...win,
                isMaximized: false,
                position: win.lastPosition || win.position,
                size: win.lastSize || win.size,
            };
        } else {
            // Maximize
            newWindows[id] = {
                ...win,
                isMaximized: true,
                lastPosition: win.position,
                lastSize: win.size,
            };
        }
        return newWindows;
    });
    focusWindow(id);
  }, [focusWindow]);

  const handleDragStop = useCallback((id: string, data: { x: number; y: number }) => {
    setWindows(prev => ({
        ...prev,
        [id]: { ...prev[id], position: { x: data.x, y: data.y } }
    }));
  }, []);

  const handleResizeStop = useCallback((id: string, size: {width: number, height: number}) => {
    setWindows(prev => ({
        ...prev,
        [id]: { ...prev[id], size: size }
    }));
  }, []);


  return (
    <div className="h-screen w-screen bg-black text-green-400 font-mono flex flex-col overflow-hidden relative">
      <Scanlines />
      <header className="shrink-0">
        <Header />
      </header>

      <main className="flex-grow relative">
        <div className="absolute inset-0 p-4 flex flex-col flex-wrap content-start gap-2">
            {APPS.map(app => (
              <DesktopIcon 
                key={app.id} 
                label={app.title} 
                id={app.id}
                onClick={() => openWindow(app.id)} 
              />
            ))}
        </div>

        {Object.values(windows).map(win =>
            win.isOpen && !win.isMinimized && (
            <Window
                key={win.id}
                id={win.id}
                title={win.title}
                onClose={() => closeWindow(win.id)}
                onFocus={() => focusWindow(win.id)}
                onMinimize={() => minimizeWindow(win.id)}
                onMaximize={() => toggleMaximizeWindow(win.id)}
                position={win.position}
                size={win.size}
                onDragStop={(data) => handleDragStop(win.id, data)}
                onResizeStop={(size) => handleResizeStop(win.id, size)}
                zIndex={win.zIndex}
                isMaximized={win.isMaximized}
            >
                <win.component />
            </Window>
            )
        )}
      </main>
      <footer className="shrink-0 h-8 bg-gray-900/70 border-t border-green-400/30 flex items-center space-x-1 px-2">
        {Object.values(windows).filter(w => w.isOpen && w.isMinimized).map(win => (
            <TaskbarItem key={win.id} title={win.title} onClick={() => openWindow(win.id)} />
        ))}
      </footer>
    </div>
  );
};

export default App;