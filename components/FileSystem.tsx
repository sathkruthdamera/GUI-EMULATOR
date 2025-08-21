import React from 'react';
import { MOCK_FILESYSTEM } from '../constants';
import { FileNode } from '../types';

interface FileTreeProps {
  node: FileNode;
  level?: number;
}

const FileTree: React.FC<FileTreeProps> = ({ node, level = 0 }) => {
  const prefix = ' '.repeat(level * 2);
  const isDir = node.type === 'DIR';

  return (
    <div>
      <div className={`whitespace-nowrap ${isDir ? 'text-green-400' : 'text-slate-300'}`}>
        <span>{prefix}{isDir ? '📁' : '📄'}</span>
        <span className="ml-2">{node.name}</span>
      </div>
      {isDir && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTree key={index} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const FileSystem: React.FC = () => {
  return (
    <div className="text-sm p-2 h-full w-full overflow-auto scrollbar-thin">
      {MOCK_FILESYSTEM.map((node, index) => (
        <FileTree key={index} node={node} />
      ))}
    </div>
  );
};