import React, { useState } from 'react';

export const TextEditor: React.FC = () => {
  const [content, setContent] = useState('Welcome to myPad Editor.\n\nStart typing...');

  return (
    <div className="p-2 h-full w-full flex flex-col bg-slate-900/50">
      <textarea
        className="w-full h-full bg-transparent text-slate-200 resize-none focus:outline-none scrollbar-thin font-mono"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        spellCheck="false"
        aria-label="Text editor"
      />
    </div>
  );
};
