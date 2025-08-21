import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Chat } from '@google/genai';
import { startAssistantChat } from '../services/geminiService';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

export const GeminiAssistant: React.FC = () => {
  const [history, setHistory] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatRef.current = startAssistantChat();
    setHistory([{ sender: 'ai', text: "Hello! I'm the Gemini Assistant. How can I help you today?" }]);
    inputRef.current?.focus();
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [history, isLoading]);

  const handleSendMessage = useCallback(async () => {
    if (isLoading || !input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setHistory(prev => [...prev, { sender: 'user', text: userMessage }]);
    setIsLoading(true);

    if (!chatRef.current) {
        setHistory(prev => [...prev, {sender: 'ai', text: 'ERROR: Chat not initialized.'}]);
        setIsLoading(false);
        return;
    }
    
    try {
      const stream = await chatRef.current.sendMessageStream({ message: userMessage });
      let streamedText = '';
      setHistory(prev => [...prev, { sender: 'ai', text: '' }]);

      for await (const chunk of stream) {
        streamedText += chunk.text;
        setHistory(prev => {
            const newHistory = [...prev];
            newHistory[newHistory.length - 1] = { sender: 'ai', text: streamedText };
            return newHistory;
        });
      }
    } catch (error) {
        console.error("Gemini Assistant error:", error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
        setHistory(prev => [...prev, { sender: 'ai', text: `SYSTEM ERROR: ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="p-4 flex flex-col h-full w-full text-slate-200 bg-slate-900/50" onClick={() => inputRef.current?.focus()}>
      <div className="flex-grow overflow-y-auto scrollbar-thin pr-2 space-y-4">
        {history.map((msg, index) => (
          <div key={index} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`p-3 rounded-lg max-w-lg ${msg.sender === 'user' ? 'bg-green-600/30 text-slate-100' : 'bg-slate-800'}`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
             <span className="text-xs text-slate-500 mt-1">{msg.sender === 'user' ? 'You' : 'Gemini'}</span>
          </div>
        ))}
         {isLoading && (
            <div className="flex flex-col items-start">
                 <div className="p-3 rounded-lg bg-slate-800">
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }}></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '400ms' }}></div>
                    </div>
                </div>
                <span className="text-xs text-slate-500 mt-1">Gemini</span>
            </div>
         )}
        <div ref={chatEndRef} />
      </div>
      <div className="mt-4 shrink-0 flex items-center space-x-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Gemini anything..."
          className="bg-slate-800 border border-slate-600 rounded-lg p-2 text-white focus:outline-none focus:border-green-400 flex-grow"
          disabled={isLoading}
        />
        <button 
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
            className="px-4 py-2 bg-green-600/50 border border-green-400/50 hover:bg-green-500/50 text-white rounded-lg disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
            aria-label="Send message"
        >
            Send
        </button>
      </div>
    </div>
  );
};
