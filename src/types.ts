export type Lang = 'uz' | 'ru' | 'en';

export type WorkspaceSection = 'ide' | 'studio3d' | 'terminal' | 'vault' | 'api';

export type ShellPersona = 'termux' | 'kali' | 'uzbshell';

export interface WorkspaceFile {
  name: string;
  language: 'html' | 'css' | 'javascript' | 'python' | 'markdown' | 'env' | 'json' | 'text';
  content: string;
}

export interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'success' | 'info';
  text: string;
  prompt?: string;
}

export type CommandCategory =
  | 'all'
  | 'termux'
  | 'kali'
  | 'linux'
  | 'python'
  | 'nodejs'
  | 'html3d'
  | 'css'
  | 'git'
  | 'sql'
  | 'network'
  | 'uzbek_cli'
  | 'ai_api';

export interface CommandItem {
  id: string;
  category: Exclude<CommandCategory, 'all'>;
  command: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  target: 'terminal' | 'editor';
}

export interface Scene3DConfig {
  preset: 'quantum-core' | 'cyber-city' | 'orbital-prism' | 'neural-lattice';
  accentHex: string;
  wireframe: boolean;
  explode: number;
  rotationSpeed: number;
  finish: 'obsidian' | 'titanium' | 'sapphire';
}

export interface ApiConnectorKey {
  id: string;
  key: string;
  label: string;
  scope: string;
  createdAt: string;
}

export type AIMode = 'architect' | 'tutor-wcode' | 'tutor-terminal' | 'explain-code' | 'api-helper';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode: AIMode;
  suggestedFiles?: WorkspaceFile[];
  suggestedCommands?: string[];
  scene3D?: Partial<Scene3DConfig>;
}
