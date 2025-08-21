import React, { useRef, useState, useEffect, useCallback } from 'react';
import Draggable from 'react-draggable';

const MinimizeIcon = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="1" y1="6" x2="11" y2="6"></line>
    </svg>
);

const MaximizeIcon = ({ isMaximized }: { isMaximized: boolean }) => (
    isMaximized ? (
        // Restore icon
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3.5" y="1.5" width="7" height="7" rx="1"></rect>
            <path d="M1.5 8.5V3.5a2 2 0 0 1 2-2h5"></path>
        </svg>
    ) : (
        // Maximize icon
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1.5" y="1.5" width="9" height="9" rx="1"></rect>
        </svg>
    )
);

interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onFocus: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  position: { x: number; y: number };
  size: { width: number; height: number };
  onDragStop: (data: { x: number; y: number }) => void;
  onResizeStop: (size: { width: number, height: number }) => void;
  zIndex: number;
  isMaximized: boolean;
}

export const Window: React.FC<WindowProps> = ({
  id,
  title,
  children,
  onClose,
  onFocus,
  onMinimize,
  onMaximize,
  position,
  size,
  onDragStop,
  onResizeStop,
  zIndex,
  isMaximized,
}) => {
  const nodeRef = useRef(null);
  const [isResizing, setIsResizing] = useState(false);
  const [internalSize, setInternalSize] = useState(size);

  useEffect(() => {
    if (!isResizing) {
        setInternalSize(size);
    }
  }, [size, isResizing]);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    onFocus(); // Bring to front when resizing

    const startSize = internalSize;
    const startPosition = { x: e.clientX, y: e.clientY };

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const newWidth = startSize.width + moveEvent.clientX - startPosition.x;
      const newHeight = startSize.height + moveEvent.clientY - startPosition.y;
      setInternalSize({
          width: Math.max(200, newWidth),
          height: Math.max(150, newHeight)
      });
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      onResizeStop(internalSize);
      setIsResizing(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [onResizeStop, onFocus, internalSize]);

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".window-title-bar"
      position={isMaximized ? { x: 0, y: 0 } : position}
      onStop={(e, data) => onDragStop(data)}
      bounds="parent"
      disabled={isMaximized || isResizing}
    >
      <div
        ref={nodeRef}
        className="absolute border border-[var(--glow-color)]/30 bg-black/80 backdrop-blur-sm flex flex-col rounded-t-lg border-glow"
        style={{
            zIndex,
            width: isMaximized ? '100%' : internalSize.width,
            height: isMaximized ? '100%' : internalSize.height,
            transition: isResizing ? 'none' : 'width 0.2s ease-out, height 0.2s ease-out',
        }}
        onMouseDown={onFocus}
      >
        <div className="window-title-bar bg-gray-900/70 p-1 flex justify-between items-center cursor-move text-sm h-8 rounded-t-lg shrink-0">
          <h2 className="text-[var(--glow-color)] text-glow font-bold ml-2 truncate pr-2">{title}</h2>
          <div className="flex items-center space-x-1 mr-1">
            <button
              onClick={onMinimize}
              className="w-6 h-6 flex items-center justify-center text-yellow-400 hover:bg-yellow-500 hover:text-white rounded-full transition-colors"
              aria-label={`Minimize ${title} window`}
            >
             <MinimizeIcon />
            </button>
            <button
              onClick={onMaximize}
              className="w-6 h-6 flex items-center justify-center text-cyan-400 hover:bg-cyan-500 hover:text-white rounded-full transition-colors"
              aria-label={`${isMaximized ? 'Restore' : 'Maximize'} ${title} window`}
            >
              <MaximizeIcon isMaximized={isMaximized} />
            </button>
            <button
              onClick={onClose}
              className="w-6 h-6 flex items-center justify-center text-red-400 hover:bg-red-500 hover:text-white rounded-full transition-colors"
              aria-label={`Close ${title} window`}
            >
              ×
            </button>
          </div>
        </div>
        <div className="flex-grow overflow-hidden bg-gray-900/50 relative">
          {children}
          {!isMaximized && (
             <div
               className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-10"
               onMouseDown={handleResizeMouseDown}
               style={{
                   backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg width='10' height='10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 0 10 L 10 0 M 5 10 L 10 5 M 8 10 L 10 8' stroke='rgb(74 222 128 / 0.5)' stroke-width='1.5'/%3E%3C/svg%3E")`,
                   backgroundRepeat: 'no-repeat',
                   backgroundPosition: 'bottom right',
               }}
            />
          )}
        </div>
      </div>
    </Draggable>
  );
};