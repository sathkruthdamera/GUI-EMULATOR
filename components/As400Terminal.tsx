import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Chat } from '@google/genai';
import { startAs400Chat } from '../services/geminiService';

const INITIAL_SCREEN = `
                         Sign On                             AS400
                                                                    
                                                                    
      User  . . . . . . . . . .   ________                            
      Password  . . . . . . . .   ________                            
                                                                    
                                                                    
                                                                    
                                                                    
                                                                    
(C) COPYRIGHT IBM CORP. 1980, 2023.                                 
`;

export const As400Terminal: React.FC = () => {
    const [screen, setScreen] = useState(INITIAL_SCREEN);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        chatRef.current = startAs400Chat();
        inputRef.current?.focus();
    }, []);

    const handleKeyDown = useCallback(async (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            const command = input.trim();
            setInput('');
            
            if (isLoading || command === '') return;

            setIsLoading(true);

            if (command.toLowerCase() === 'clear') {
                setScreen('');
                setIsLoading(false);
                return;
            }

            if (!chatRef.current) {
                setScreen('\n\nERROR: Chat not initialized.\n');
                setIsLoading(false);
                return;
            }

            try {
                // For AS/400, it's better to show the full response at once to mimic screen refresh
                const response = await chatRef.current.sendMessage({ message: command });
                setScreen(response.text);
            } catch (error) {
                console.error("AS/400 Gemini error:", error);
                const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
                setScreen(`\n\nSYSTEM ERROR: ${errorMessage}\n\n`);
            } finally {
                setIsLoading(false);
            }
        }
    }, [input, isLoading]);

    useEffect(() => {
        // Refocus input after loading is complete
        if (!isLoading) {
            inputRef.current?.focus();
        }
    }, [isLoading]);


    return (
        <div 
            className="text-sm p-2 h-full w-full flex flex-col bg-black text-green-300 font-mono"
            onClick={() => inputRef.current?.focus()}
        >
            <pre className="whitespace-pre-wrap flex-grow">
                {isLoading ? '\n\n\n\n\n                     Processing...' : screen}
            </pre>
            <div className="shrink-0 flex items-center mt-2">
                <span>==={'>'}</span>
                <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="bg-transparent border-none text-green-300 focus:outline-none flex-grow ml-2"
                    autoFocus
                    disabled={isLoading}
                />
                 <div className={`w-2 h-4 bg-green-300 ml-1 ${!isLoading ? 'animate-pulse' : ''}`}></div>
            </div>
            <div className="text-xs text-center border-t border-green-300/30 pt-1 shrink-0">
                Type 'help' for commands. 'signoff' or 'exit' to quit.
            </div>
        </div>
    );
};
