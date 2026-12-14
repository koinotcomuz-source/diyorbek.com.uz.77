import React, { useState } from 'react';
import { Check, Copy, KeyRound, PlugZap, RefreshCw } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { ApiConnectorKey, Lang } from '../types';

interface ApiConnectorPanelProps {
  lang: Lang;
  keys: ApiConnectorKey[];
  activeKey: string;
  onSelectActiveKey: (key: string) => void;
  onGenerateKey: (label: string) => Promise<void>;
  onAutoConnectToWCode: (key: string) => void;
}

export const ApiConnectorPanel: React.FC<ApiConnectorPanelProps> = ({
  lang,
  keys,
  activeKey,
  onSelectActiveKey,
  onGenerateKey,
  onAutoConnectToWCode,
}) => {
  const t = UI_TEXT[lang];
  const [label, setLabel] = useState('');
  const [creating, setCreating] = useState(false);
  const [connectedMsg, setConnectedMsg] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<string>('');
  const [testing, setTesting] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await onGenerateKey(label.trim() || 'W.Code Project Key');
      setLabel('');
    } finally {
      setCreating(false);
    }
  };

  const handleAutoConnect = () => {
    onAutoConnectToWCode(activeKey);
    setConnectedMsg(true);
    setTimeout(() => setConnectedMsg(false), 3000);
  };

  const handleTestLive = async () => {
    setTesting(true);
    try {
      const res = await fetch('/api/sandbox/demo-data', {
        headers: { 'x-wcode-key': activeKey },
      });
      const json = await res.json();
      setTestResult(JSON.stringify(json, null, 2));
    } catch (err) {
      setTestResult(String(err));
    } finally {
      setTesting(false);
    }
  };

  const jsSnippet = `const res = await fetch("/api/sandbox/demo-data", {
  headers: { "x-wcode-key": "${activeKey}" }
});
const data = await res.json();
console.log(data);`;

  const pySnippet = `import os, requests

API_KEY = os.getenv("WCODE_API_KEY", "${activeKey}")
res = requests.get("http://localhost:3000/api/sandbox/demo-data", headers={"x-wcode-key": API_KEY})
print(res.json())`;

  return (
    <section className="rounded-xl border border-slate-800 bg-[#0D131F] p-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-50">{t.apiPanel.title}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">{t.apiPanel.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleAutoConnect}
          className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0"
        >
          {connectedMsg ? <Check className="h-4 w-4" /> : <PlugZap className="h-4 w-4" />}
          <span>{connectedMsg ? t.apiPanel.autoConnectedMsg : t.apiPanel.autoConnectBtn}</span>
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Create & Select Keys */}
        <div className="space-y-4 lg:col-span-5">
          <form onSubmit={handleCreate} className="rounded-lg border border-slate-800 bg-[#090D16] p-4 space-y-3">
            <label className="block text-xs font-semibold text-slate-300">
              {t.apiPanel.createLabel}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder={t.apiPanel.createPlaceholder}
                className="w-full rounded-lg border border-slate-800 bg-[#0D131F] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={creating}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300 whitespace-nowrap shrink-0"
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>{t.apiPanel.generateKey}</span>
              </button>
            </div>
          </form>

          <div className="rounded-lg border border-slate-800 bg-[#090D16] p-4">
            <h3 className="text-xs font-semibold text-slate-300">{t.apiPanel.activeKeys}</h3>
            <ul className="mt-3 space-y-2">
              {keys.map((item) => {
                const isSelected = item.key === activeKey;
                return (
                  <li
                    key={item.id}
                    className={`rounded-lg border p-3 transition-colors ${
                      isSelected ? 'border-cyan-500/60 bg-slate-900' : 'border-slate-800 bg-[#0D131F]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectActiveKey(item.key)}
                        className="text-left text-xs font-semibold text-slate-100 hover:text-cyan-300"
                      >
                        {item.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(item.key);
                          setCopiedKey(item.key);
                          setTimeout(() => setCopiedKey(null), 1500);
                        }}
                        className="text-slate-400 hover:text-white"
                      >
                        {copiedKey === item.key ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-cyan-300 break-all">
                      {item.key}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500">{item.scope}</div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Right: Auto-Wired Code Snippets + Live Endpoint Tester */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-lg border border-slate-800 bg-[#090D16] p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-300">{t.apiPanel.endpointsTitle}</h3>
              <button
                type="button"
                onClick={handleTestLive}
                disabled={testing}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-emerald-300 hover:border-emerald-500/50 whitespace-nowrap"
              >
                <RefreshCw className={`h-3 w-3 ${testing ? 'animate-spin' : ''}`} />
                <span>{t.apiPanel.testEndpoint}</span>
              </button>
            </div>
            <div className="mt-2 space-y-1 font-mono text-xs text-slate-400">
              <div>GET /api/sandbox/demo-data · header: x-wcode-key</div>
              <div>POST /api/sandbox/ai-proxy · header: x-wcode-key</div>
            </div>
            {testResult && (
              <pre className="mt-3 max-h-40 overflow-auto rounded border border-slate-800 bg-[#0D131F] p-3 font-mono text-[11px] text-emerald-300">
                {testResult}
              </pre>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-[#090D16] p-3.5">
              <div className="mb-2 text-xs font-semibold text-slate-300">{t.apiPanel.snippetJs}</div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-cyan-300">
                {jsSnippet}
              </pre>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[#090D16] p-3.5">
              <div className="mb-2 text-xs font-semibold text-slate-300">{t.apiPanel.snippetPy}</div>
              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-amber-300">
                {pySnippet}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
