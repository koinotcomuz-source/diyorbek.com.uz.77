import React, { useState } from 'react';
import { Boxes, Check, Play, Send, Sparkles } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { AIMode, ChatMessage, Lang, Scene3DConfig, WorkspaceFile } from '../types';

interface AIAssistantPanelProps {
  lang: Lang;
  messages: ChatMessage[];
  activeMode: AIMode;
  onChangeMode: (mode: AIMode) => void;
  loading: boolean;
  onSendChat: (prompt: string, mode: AIMode) => void;
  onBuildProject: (prompt: string, include3D: boolean) => void;
  onApplyFiles: (files: WorkspaceFile[], scene3D?: Partial<Scene3DConfig>) => void;
  onRunCommand: (cmd: string) => void;
}

export const AIAssistantPanel: React.FC<AIAssistantPanelProps> = ({
  lang,
  messages,
  activeMode,
  onChangeMode,
  loading,
  onSendChat,
  onBuildProject,
  onApplyFiles,
  onRunCommand,
}) => {
  const t = UI_TEXT[lang];
  const [input, setInput] = useState('');
  const [include3D, setInclude3D] = useState(true);
  const [appliedMsgId, setAppliedMsgId] = useState<string | null>(null);

  const modes: { id: AIMode; label: string }[] = [
    { id: 'architect', label: t.ai.modes.architect },
    { id: 'tutor-wcode', label: t.ai.modes.tutorWcode },
    { id: 'tutor-terminal', label: t.ai.modes.tutorTerminal },
    { id: 'explain-code', label: t.ai.modes.explainCode },
    { id: 'api-helper', label: t.ai.modes.apiHelper },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    if (activeMode === 'architect') {
      onBuildProject(trimmed, include3D);
    } else {
      onSendChat(trimmed, activeMode);
    }
    setInput('');
  };

  return (
    <aside className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0D131F]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#111827] px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <h2 className="font-display text-sm font-bold text-slate-50">{t.ai.title}</h2>
        </div>

        <label className="inline-flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={include3D}
            onChange={(e) => setInclude3D(e.target.checked)}
            className="accent-cyan-400"
          />
          <span>{t.ai.include3d}</span>
        </label>
      </div>

      {/* Mode Selector */}
      <div className="flex flex-wrap gap-1 border-b border-slate-800 bg-[#0B0F17] p-2">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onChangeMode(m.id)}
            className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              activeMode === m.id
                ? 'bg-cyan-500 text-slate-950 font-semibold'
                : 'bg-slate-900 text-slate-400 hover:text-slate-100'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Quick Starter Prompts */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/70 bg-[#090D16] px-3 py-2">
        {t.ai.quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            type="button"
            disabled={loading}
            onClick={() => {
              if (idx === 0) onBuildProject(qp, include3D);
              else if (idx === 1) onSendChat(qp, 'tutor-wcode');
              else if (idx === 2) onSendChat(qp, 'tutor-terminal');
              else onSendChat(qp, 'api-helper');
            }}
            className="rounded border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-left text-[11px] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-200 transition-colors"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[280px] max-h-[420px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-lg border p-3 text-xs leading-relaxed ${
              msg.role === 'user'
                ? 'ml-6 border-cyan-500/30 bg-cyan-950/20 text-slate-100'
                : 'mr-4 border-slate-800 bg-[#090D16] text-slate-200'
            }`}
          >
            <div className="whitespace-pre-wrap">{msg.text}</div>

            {msg.suggestedFiles && msg.suggestedFiles.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onApplyFiles(msg.suggestedFiles!, msg.scene3D);
                    setAppliedMsgId(msg.id);
                    setTimeout(() => setAppliedMsgId(null), 2500);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  {appliedMsgId === msg.id ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Boxes className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {appliedMsgId === msg.id ? t.ai.applied : t.ai.applyToWcode} (
                    {msg.suggestedFiles.length})
                  </span>
                </button>
              </div>
            )}

            {msg.suggestedCommands && msg.suggestedCommands.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {msg.suggestedCommands.map((cmd, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onRunCommand(cmd)}
                    className="inline-flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-950/30 px-2 py-1 font-mono text-[11px] text-emerald-300 hover:bg-emerald-900/40"
                  >
                    <Play className="h-3 w-3" />
                    <span>{cmd}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="rounded-lg border border-slate-800 bg-[#090D16] p-3 text-xs text-cyan-300">
            {t.ai.generating}
          </div>
        )}
      </div>

      {/* Prompt Form */}
      <form onSubmit={handleSubmit} className="border-t border-slate-800 bg-[#0B0F17] p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.ai.promptPlaceholder}
            className="w-full rounded-lg border border-slate-800 bg-[#090D16] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{activeMode === 'architect' ? t.ai.build3dBtn : t.ai.send}</span>
          </button>
        </div>
      </form>
    </aside>
  );
};
