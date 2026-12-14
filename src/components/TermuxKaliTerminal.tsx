import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Terminal as TerminalIcon, Trash2 } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { Lang, ShellPersona, TerminalLine, WorkspaceFile } from '../types';

interface TermuxKaliTerminalProps {
  lang: Lang;
  persona: ShellPersona;
  onChangePersona: (p: ShellPersona) => void;
  files: WorkspaceFile[];
  lines: TerminalLine[];
  commandHistory: string[];
  onExecuteCommand: (rawCmd: string) => void;
  onClear: () => void;
  onTeachTerminal: () => void;
}

export const TermuxKaliTerminal: React.FC<TermuxKaliTerminalProps> = ({
  lang,
  persona,
  onChangePersona,
  files,
  lines,
  commandHistory,
  onExecuteCommand,
  onClear,
  onTeachTerminal,
}) => {
  const t = UI_TEXT[lang];
  const [input, setInput] = useState('');
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const promptPrefix =
    persona === 'kali'
      ? 'root@wcode-kali:~/workspace#'
      : persona === 'uzbshell'
      ? 'dasturchi@uzb-shell:~/loyiha$'
      : 'u0_a102@termux:~/wcode$';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onExecuteCommand(input.trim());
    setInput('');
    setHistoryIdx(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = historyIdx === -1 ? commandHistory.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(commandHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      if (historyIdx >= commandHistory.length - 1) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.split(' ');
      const last = parts[parts.length - 1];
      if (last) {
        const match = files.find((f) => f.name.startsWith(last));
        if (match) {
          parts[parts.length - 1] = match.name;
          setInput(parts.join(' '));
        }
      }
    }
  };

  const quickChips =
    persona === 'kali'
      ? ['neofetch', 'ls -la', 'nmap -sV localhost', 'nikto -h localhost', 'python3 my.py', 'help']
      : persona === 'uzbshell'
      ? ['yordam', 'tizim', 'royxat', 'ishga-tushir my.py', 'tarmoq', 'kod-qidir 3d']
      : ['neofetch', 'pkg update', 'ls', 'python3 my.py', 'node index.js', 'termux-battery-status'];

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#080B12]">
      {/* Terminal Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#101624] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <TerminalIcon className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-slate-100">{t.terminal.title}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Shell Persona Switcher */}
          <div className="flex items-center gap-1 rounded-lg bg-[#090D16] p-1 border border-slate-800">
            {(
              [
                { id: 'termux', label: t.terminal.personaTermux },
                { id: 'kali', label: t.terminal.personaKali },
                { id: 'uzbshell', label: t.terminal.personaUzb },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onChangePersona(p.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  persona === p.id
                    ? 'bg-emerald-500 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onTeachTerminal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:border-cyan-500/60 whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.terminal.teachMe}</span>
          </button>

          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white whitespace-nowrap"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>{t.terminal.clear}</span>
          </button>
        </div>
      </div>

      {/* Quick Command Bar */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 bg-[#0B101B] px-4 py-2">
        <span className="mr-1 text-[11px] font-medium text-slate-500">{t.terminal.quickCommands}:</span>
        {quickChips.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => onExecuteCommand(cmd)}
            className="rounded border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Output Stream */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[400px] overflow-y-auto p-4 font-mono text-xs leading-relaxed cursor-text space-y-1.5"
      >
        {lines.map((line) => (
          <div key={line.id} className="whitespace-pre-wrap break-words">
            {line.type === 'input' ? (
              <div>
                <span className={persona === 'kali' ? 'text-rose-400 font-semibold' : 'text-emerald-400 font-semibold'}>
                  {line.prompt || promptPrefix}
                </span>{' '}
                <span className="text-slate-100">{line.text}</span>
              </div>
            ) : (
              <div
                className={
                  line.type === 'error'
                    ? 'text-rose-400'
                    : line.type === 'success'
                    ? 'text-emerald-300'
                    : line.type === 'info'
                    ? 'text-cyan-300'
                    : 'text-slate-300'
                }
              >
                {line.text}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Prompt Input Row */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-slate-800 bg-[#0B101B] px-4 py-2.5 font-mono text-xs"
      >
        <span
          className={`shrink-0 font-semibold ${
            persona === 'kali' ? 'text-rose-400' : 'text-emerald-400'
          }`}
        >
          {promptPrefix}
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={t.terminal.placeholder}
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-md bg-emerald-500 px-3 py-1.5 text-xs font-sans font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
        >
          {t.terminal.run}
        </button>
      </form>
    </div>
  );
};
