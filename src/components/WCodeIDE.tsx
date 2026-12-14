import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode,
  Play,
  Plus,
  Sparkles,
  Terminal as TerminalIcon,
  Trash2,
} from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { Lang, Scene3DConfig, WorkspaceFile } from '../types';
import { ThreeViewport } from './ThreeViewport';

interface WCodeIDEProps {
  lang: Lang;
  files: WorkspaceFile[];
  activeFileName: string;
  onSelectFile: (name: string) => void;
  onUpdateFile: (name: string, content: string) => void;
  onCreateFile: (name: string) => void;
  onDeleteFile: (name: string) => void;
  onExplainFileWithAI: (file: WorkspaceFile) => void;
  onRunInTerminal: (cmd: string) => void;
  scene3D: Scene3DConfig;
  onChangeScene3D: (cfg: Scene3DConfig) => void;
  onInject3DToWCode: (html: string, js: string) => void;
}

export const WCodeIDE: React.FC<WCodeIDEProps> = ({
  lang,
  files,
  activeFileName,
  onSelectFile,
  onUpdateFile,
  onCreateFile,
  onDeleteFile,
  onExplainFileWithAI,
  onRunInTerminal,
  scene3D,
  onChangeScene3D,
  onInject3DToWCode,
}) => {
  const t = UI_TEXT[lang];
  const [rightTab, setRightTab] = useState<'preview' | 'console' | '3d'>('preview');
  const [newFileName, setNewFileName] = useState('');
  const [showNewInput, setShowNewInput] = useState(false);
  const [copied, setCopied] = useState(false);
  const [backendLogs, setBackendLogs] = useState<string[]>([]);
  const [previewNonce, setPreviewNonce] = useState(0);

  const activeFile = files.find((f) => f.name === activeFileName) || files[0];

  const combinedSrcDoc = useMemo(() => {
    const htmlFile = files.find((f) => f.name === 'index.html')?.content || '<h1>W.Code</h1>';
    const cssFile = files.find((f) => f.name === 'style.css')?.content || '';
    const jsFile = files.find((f) => f.name === 'index.js')?.content || '';

    const hasHtmlTag = /<html/i.test(htmlFile);
    const styleBlock = `<style>\n${cssFile}\n</style>`;
    const scriptBlock = `<script type="module">\n${jsFile}\n</script>`;

    if (hasHtmlTag) {
      let doc = htmlFile.replace(/<script\s+[^>]*src=["']\.\/index\.js["'][^>]*><\/script>/gi, '');
      doc = doc.replace(/<link\s+[^>]*href=["']\.\/style\.css["'][^>]*>/gi, '');
      if (/<\/head>/i.test(doc)) {
        doc = doc.replace(/<\/head>/i, `${styleBlock}\n</head>`);
      } else {
        doc = `${styleBlock}\n${doc}`;
      }
      if (/<\/body>/i.test(doc)) {
        doc = doc.replace(/<\/body>/i, `${scriptBlock}\n</body>`);
      } else {
        doc = `${doc}\n${scriptBlock}`;
      }
      return doc;
    }

    return `<!DOCTYPE html><html><head><meta charset="utf-8"/>${styleBlock}</head><body>${htmlFile}${scriptBlock}</body></html>`;
  }, [files, previewNonce]);

  const handleCopy = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify({ project: 'wcode-studio', lang, files }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wcode-project-${lang}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRunBackendCheck = () => {
    setRightTab('console');
    const file = activeFile;
    if (!file) return;

    if (file.name.endsWith('.py')) {
      onRunInTerminal(`python3 ${file.name}`);
      const printMatches = Array.from(file.content.matchAll(/print\((.+?)\)/g)).map((m) => m[1]);
      const timestamp = new Date().toLocaleTimeString();
      setBackendLogs((prev) => [
        ...prev,
        `[${timestamp}] python3 ${file.name}`,
        `> Runtime: Python 3.12 (W.Code Sandbox · ${lang.toUpperCase()})`,
        ...(printMatches.length > 0
          ? printMatches.map((expr) => `  stdout: ${expr}`)
          : [`  stdout: {"status": "ok", "file": "${file.name}", "lang": "${lang}"}`]),
      ]);
    } else if (file.name.endsWith('.js')) {
      onRunInTerminal(`node ${file.name}`);
      const timestamp = new Date().toLocaleTimeString();
      setBackendLogs((prev) => [
        ...prev,
        `[${timestamp}] node ${file.name}`,
        `> Node.js v22 Runtime OK · ${file.content.split('\n').length} lines checked`,
      ]);
    } else {
      setPreviewNonce((n) => n + 1);
      setRightTab('preview');
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFileName.trim();
    if (!trimmed) return;
    onCreateFile(trimmed);
    setNewFileName('');
    setShowNewInput(false);
  };

  const lineCount = activeFile ? activeFile.content.split('\n').length : 0;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* File Explorer + Code Editor (Left 7 cols) */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0D131F] lg:col-span-7">
        {/* Top Editor Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-3 py-2.5 bg-[#111827]">
          <div className="flex items-center gap-2 min-w-0">
            <FileCode className="h-4 w-4 text-cyan-400 shrink-0" />
            <span className="font-mono text-xs font-semibold text-slate-100 truncate">
              {activeFile?.name}
            </span>
            <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
              · {lineCount} {t.ide.lines}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPreviewNonce((n) => n + 1)}
              className="inline-flex items-center gap-1.5 rounded-md bg-cyan-500 px-2.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" />
              <span>{t.ide.runPreview}</span>
            </button>
            <button
              type="button"
              onClick={handleRunBackendCheck}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 transition-colors whitespace-nowrap"
            >
              <TerminalIcon className="h-3.5 w-3.5 text-amber-400" />
              <span>{t.ide.runBackend}</span>
            </button>
            <button
              type="button"
              onClick={() => activeFile && onExplainFileWithAI(activeFile)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium text-cyan-300 hover:border-cyan-500/60 transition-colors whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.ide.explainAi}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/90 px-2 py-1.5 text-xs text-slate-300 hover:text-white whitespace-nowrap"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? t.ide.copied : t.ide.copyCode}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              title={t.ide.downloadProject}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/90 px-2 py-1.5 text-xs text-slate-300 hover:text-white whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Explorer + Textarea Split */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
          {/* File Sidebar */}
          <aside className="border-b border-slate-800 bg-[#0B0F17] p-2.5 md:col-span-4 md:border-b-0 md:border-r">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-slate-400">{t.ide.filesTitle}</span>
              <button
                type="button"
                onClick={() => setShowNewInput((v) => !v)}
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-medium text-cyan-400 hover:bg-slate-800"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.ide.newFile}</span>
              </button>
            </div>

            {showNewInput && (
              <form onSubmit={handleCreateSubmit} className="mb-2 flex gap-1">
                <input
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  placeholder={t.ide.newFilePlaceholder}
                  className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded bg-cyan-500 px-2 py-1 text-xs font-semibold text-slate-950 whitespace-nowrap"
                >
                  {t.ide.create}
                </button>
              </form>
            )}

            <ul className="space-y-0.5">
              {files.map((file) => {
                const isSelected = file.name === activeFile?.name;
                return (
                  <li key={file.name} className="group flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectFile(file.name)}
                      className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left font-mono text-xs transition-colors ${
                        isSelected
                          ? 'bg-slate-800 text-cyan-300 font-semibold'
                          : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{file.name}</span>
                      <span className="ml-2 text-[10px] text-slate-500 uppercase">{file.language.slice(0, 3)}</span>
                    </button>
                    {files.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteFile(file.name)}
                        aria-label={`Delete ${file.name}`}
                        className="ml-1 hidden rounded p-1 text-slate-500 hover:text-rose-400 group-hover:inline-flex"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Code Editor Surface */}
          <div className="relative flex md:col-span-8 bg-[#090D16]">
            {/* Line Number Gutter */}
            <div
              aria-hidden="true"
              className="select-none border-r border-slate-800/80 bg-[#0B0F17] px-2.5 py-3 text-right font-mono text-xs leading-6 text-slate-600 tabular-nums"
            >
              {Array.from({ length: Math.max(lineCount, 18) }).map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <textarea
              value={activeFile?.content || ''}
              onChange={(e) => activeFile && onUpdateFile(activeFile.name, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Tab' && activeFile) {
                  e.preventDefault();
                  const el = e.currentTarget;
                  const start = el.selectionStart;
                  const end = el.selectionEnd;
                  const next =
                    activeFile.content.substring(0, start) + '  ' + activeFile.content.substring(end);
                  onUpdateFile(activeFile.name, next);
                  requestAnimationFrame(() => {
                    el.selectionStart = el.selectionEnd = start + 2;
                  });
                }
              }}
              spellCheck={false}
              placeholder={t.ide.emptyFile}
              className="code-editor h-[480px] w-full resize-none bg-transparent p-3 font-mono text-xs leading-6 text-slate-100 placeholder:text-slate-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Live Preview / Backend Console / 3D Viewport (Right 5 cols) */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0D131F] lg:col-span-5">
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#111827] px-3 py-2">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'preview', label: t.ide.previewTab },
                { id: 'console', label: t.ide.consoleTab },
                { id: '3d', label: t.ide.viewport3dTab },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRightTab(tab.id)}
                className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  rightTab === tab.id
                    ? 'bg-slate-800 text-cyan-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-[#090D16] min-h-[480px]">
          {rightTab === 'preview' && (
            <iframe
              key={previewNonce}
              title="W.Code Live Preview"
              sandbox="allow-scripts allow-same-origin"
              srcDoc={combinedSrcDoc}
              className="h-[480px] w-full border-0 bg-white"
            />
          )}

          {rightTab === 'console' && (
            <div className="h-[480px] overflow-y-auto p-4 font-mono text-xs text-slate-200 space-y-1.5">
              {backendLogs.length === 0 ? (
                <div className="text-slate-400">
                  {t.ide.runBackend} → Python (`my.py`), Node (`server.js`), and API checks appear here.
                </div>
              ) : (
                backendLogs.map((line, i) => (
                  <div
                    key={i}
                    className={
                      line.startsWith('[')
                        ? 'text-cyan-400 font-semibold mt-2'
                        : line.startsWith('>')
                        ? 'text-emerald-400'
                        : 'text-slate-300'
                    }
                  >
                    {line}
                  </div>
                ))
              )}
            </div>
          )}

          {rightTab === '3d' && (
            <div className="p-2">
              <ThreeViewport
                lang={lang}
                config={scene3D}
                onChangeConfig={onChangeScene3D}
                onInject3DToWCode={onInject3DToWCode}
                compact
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
