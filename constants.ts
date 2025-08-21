
import { FileNode } from './types';

export const MOCK_FILESYSTEM: FileNode[] = [
  {
    name: 'bin',
    type: 'DIR',
    children: [
      { name: 'sh', type: 'FILE' },
      { name: 'ls', type: 'FILE' },
      { name: 'cat', type: 'FILE' },
    ],
  },
  {
    name: 'home',
    type: 'DIR',
    children: [
      { 
        name: 'user', 
        type: 'DIR',
        children: [
            { name: 'projects', type: 'DIR', children: [
                { name: 'mygui-clone.jsx', type: 'FILE' }
            ]},
            { name: 'docs', type: 'DIR' },
            { name: 'downloads', type: 'DIR' },
        ]
      },
    ],
  },
  {
    name: 'root',
    type: 'DIR',
    children: [{ name: '.bashrc', type: 'FILE' }],
  },
  {
    name: 'var',
    type: 'DIR',
    children: [{ name: 'log', type: 'DIR', children: [{name: 'sys.log', type: 'FILE'}] }],
  },
];

export const KEYBOARD_LAYOUT = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];
