import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Chat } from '@google/genai';
import { startChat } from '../services/geminiService';

interface HistoryItem {
  type: 'command' | 'response';
  text: string;
}

export const Terminal: React.FC = () => {
  const [history, setHistory] = useState<HistoryItem[]>([
    { type: 'response', text: 'Initializing myGUI.OS v2.5... OK\nConnecting to Gemini Core... OK\nWelcome, user. Type \'help\' for a list of commands.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatRef.current = startChat();
    // Focus the input when the component mounts (e.g., window opens)
    inputRef.current?.focus();
  }, []);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [history]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };
  
  const handleCommandSubmit = useCallback(async () => {
    if (isLoading || !input.trim()) return;

    const command = input.trim();
    setInput('');
    setHistory(prev => [...prev, { type: 'command', text: command }]);
    setIsLoading(true);

    if (command.toLowerCase() === 'clear') {
        setHistory([]);
        setIsLoading(false);
        return;
    }
    
    if (!chatRef.current) {
        setHistory(prev => [...prev, {type: 'response', text: 'ERROR: Chat not initialized.'}]);
        setIsLoading(false);
        return;
    }

    try {
      const stream = await chatRef.current.sendMessageStream({ message: command });
      let streamedText = '';
      setHistory(prev => [...prev, { type: 'response', text: '' }]);

      for await (const chunk of stream) {
        streamedText += chunk.text;
        setHistory(prev => {
            const newHistory = [...prev];
            newHistory[newHistory.length - 1] = { type: 'response', text: streamedText };
            return newHistory;
        });
      }
    } catch (error) {
        console.error("Gemini API error:", error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        setHistory(prev => [...prev, { type: 'response', text: `SYSTEM ERROR: ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }

  }, [input, isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommandSubmit();
    }
  };

  const renderHistory = () => {
    return history.map((item, index) => {
      if (item.type === 'command') {
        return (
          <div key={index}>
            <span className="text-green-400 text-glow">[user@myGUI ~]$ </span>
            <span className="text-white">{item.text}</span>
          </div>
        );
      }
      return <div key={index} className="whitespace-pre-wrap text-slate-200">{item.text}</div>;
    });
  };

  return (
    <div className="p-2 flex flex-col h-full text-base" onClick={() => inputRef.current?.focus()}>
      <div className="flex-grow overflow-y-auto scrollbar-thin pr-2">
        {renderHistory()}
        {isLoading && <div className="text-green-400 animate-pulse">Processing...</div>}
        <div ref={terminalEndRef} />
      </div>
      <div className="flex items-center mt-2 shrink-0">
        <span className="text-green-400 text-glow">[user@myGUI ~]$ </span>
        <input
          ref={inputRef}
          id="terminal-input"
          type="text"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="bg-transparent border-none text-white focus:outline-none flex-grow ml-2"
          autoFocus
          disabled={isLoading}
        />
        <div className="w-2 h-5 bg-green-400 animate-pulse ml-1"></div>
      </div>
    </div>
  );
};