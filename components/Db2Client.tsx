import React, { useState } from 'react';
import { executeDb2Query } from '../services/geminiService';

export const Db2Client: React.FC = () => {
  const [query, setQuery] = useState("SELECT * FROM PRODLIB.EMPLOYEES WHERE DEPT_ID = 101;");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleExecute = async () => {
    if (!query || isLoading) return;
    
    setIsLoading(true);
    setResult(null);
    
    const responseText = await executeDb2Query(query);
    setResult(responseText.trim());
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        handleExecute();
    }
  };

  return (
    <div className="text-sm p-4 h-full w-full flex flex-col overflow-hidden text-slate-300">
      <h3 className="text-green-400 text-glow text-lg shrink-0">DB2 Connection Interface</h3>
      <div className="mt-4 shrink-0">
        <p><span className="text-green-400">Status:</span> Connected to `db2.prod.corp`</p>
        <p><span className="text-green-400">User:</span> `SYSADM`</p>
        <p><span className="text-green-400">Latency:</span> {Math.floor(Math.random() * 20) + 8}ms</p>
      </div>
      <div className="mt-6 flex flex-col flex-grow min-h-0">
        <label htmlFor="db2-query" className="text-green-400 block mb-2 shrink-0">SQL Query (Ctrl+Enter to run):</label>
        <textarea 
            id="db2-query"
            className="w-full h-24 bg-slate-800/80 p-2 border border-green-400/30 rounded focus:outline-none focus:border-green-400 text-white font-mono shrink-0"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="e.g., SELECT DEPT_NAME, LOCATION FROM PRODLIB.DEPARTMENTS;"
        />
        <button 
            onClick={handleExecute}
            disabled={isLoading}
            className="mt-2 px-4 py-1 bg-green-600/50 border border-green-400/50 hover:bg-green-500/50 text-white rounded disabled:bg-slate-600 disabled:cursor-not-allowed shrink-0">
            {isLoading ? 'Executing...' : 'Execute'}
        </button>
        <div className="mt-4 flex-grow overflow-y-auto scrollbar-thin">
            <h4 className="text-green-400 text-glow">Result:</h4>
            {isLoading && <p className="text-gray-400 animate-pulse">Querying database...</p>}
            {result && (
                <pre className="whitespace-pre-wrap text-white bg-slate-900/50 p-2 mt-1 rounded">{result}</pre>
            )}
        </div>
      </div>
    </div>
  );
};
