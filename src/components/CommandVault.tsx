import React, { useMemo, useState } from 'react';
import { Check, Code2, Copy, Play, Search } from 'lucide-react';
import { COMMAND_LIBRARY } from '../data/commandLibrary';
import { UI_TEXT } from '../data/i18n';
import { CommandCategory, CommandItem, Lang } from '../types';

interface CommandVaultProps {
  lang: Lang;
  initialSearch?: string;
  onRunInTerminal: (cmd: string) => void;
  onInsertIntoWCode: (snippet: string) => void;
}

const CATEGORIES: CommandCategory[] = [
  'all',
  'termux',
  'kali',
  'uzbek_cli',
  'python',
  'nodejs',
  'html3d',
  'css',
  'linux',
  'git',
  'sql',
  'network',
  'ai_api',
];

export const CommandVault: React.FC<CommandVaultProps> = ({
  lang,
  initialSearch = '',
  onRunInTerminal,
  onInsertIntoWCode,
}) => {
  const t = UI_TEXT[lang];
  const [category, setCategory] = useState<CommandCategory>('all');
  const [query, setQuery] = useState(initialSearch);
  const [limit, setLimit] = useState(48);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAllLangs, setShowAllLangs] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMMAND_LIBRARY.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.command.toLowerCase().includes(q) ||
        item.title.uz.toLowerCase().includes(q) ||
        item.title.ru.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.desc[lang].toLowerCase().includes(q)
      );
    });
  }, [category, query, lang]);

  const visible = filtered.slice(0, limit);

  const handleCopy = (item: CommandItem) => {
    navigator.clipboard.writeText(item.command);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section className="rounded-xl border border-slate-800 bg-[#0D131F] p-5">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-50">{t.vault.title}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">{t.vault.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={showAllLangs}
              onChange={(e) => setShowAllLangs(e.target.checked)}
              className="accent-cyan-400"
            />
            <span>UZ · RU · EN</span>
          </label>
          <span className="font-mono text-xs text-cyan-300 tabular-nums">
            {t.vault.totalShowing}: {filtered.length} / {COMMAND_LIBRARY.length}
          </span>
        </div>
      </div>

      {/* Search & Category Controls */}
      <div className="mt-4 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(48);
            }}
            placeholder={t.vault.searchPlaceholder}
            className="w-full rounded-lg border border-slate-800 bg-[#090D16] py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLimit(48);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                category === cat
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {t.vault.categories[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {visible.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-lg border border-slate-800 bg-[#090D16] py-12 text-center">
          <p className="text-sm text-slate-400">{t.vault.emptyResult}</p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="mt-3 rounded-lg bg-slate-800 px-4 py-2 text-xs font-medium text-slate-100 hover:bg-slate-700"
          >
            {t.vault.resetFilter}
          </button>
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#090D16] p-4 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{t.vault.categories[item.category]}</span>
                    <span className="font-mono tabular-nums">#{item.id.replace('cmd-', '')}</span>
                  </div>

                  <h3 className="mt-1.5 text-sm font-semibold text-slate-100">
                    {item.title[lang]}
                  </h3>

                  {showAllLangs ? (
                    <div className="mt-1 space-y-0.5 text-xs text-slate-400">
                      <p>UZ: {item.desc.uz}</p>
                      <p>RU: {item.desc.ru}</p>
                      <p>EN: {item.desc.en}</p>
                    </div>
                  ) : (
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {item.desc[lang]}
                    </p>
                  )}

                  <pre className="mt-3 overflow-x-auto rounded border border-slate-800 bg-[#0D131F] p-2.5 font-mono text-[11px] leading-relaxed text-cyan-300">
                    {item.command}
                  </pre>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-3">
                  <button
                    type="button"
                    onClick={() => onRunInTerminal(item.command)}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25 whitespace-nowrap"
                  >
                    <Play className="h-3 w-3" />
                    <span>{t.vault.runInTerminal}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onInsertIntoWCode(item.command)}
                    className="inline-flex items-center gap-1 rounded bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap"
                  >
                    <Code2 className="h-3 w-3" />
                    <span>{t.vault.insertToEditor}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="ml-auto inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-slate-400 hover:text-white whitespace-nowrap"
                  >
                    {copiedId === item.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{t.vault.copy}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length > limit && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 60)}
                className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-500 hover:text-white"
              >
                +60 ({filtered.length - limit} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
