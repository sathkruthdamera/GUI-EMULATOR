
export interface SystemStats {
  cpu: number;
  ram: number;
  processes: number;
}

export interface NetworkStats {
  ip: string;
  down: number;
  up: number;
}

export interface FileNode {
  name: string;
  type: 'FILE' | 'DIR';
  children?: FileNode[];
}
