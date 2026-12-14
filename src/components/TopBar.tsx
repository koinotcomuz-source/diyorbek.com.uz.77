import React from 'react';
import { UI_TEXT } from '../data/i18n';
import { Lang, WorkspaceSection } from '../types';

interface TopBarProps {
  lang: Lang;
  activeSection: WorkspaceSection;
  onSelectSection: (section: WorkspaceSection) => void;
  onOpenAIBuilder: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  activeSection,
  onSelectSection,
  onOpenAIBuilder,
}) => {
  const t = UI_TEXT[lang];

  const navItems: { id: WorkspaceSection; label: string }[] = [
    { id: 'ide', label: t.nav.ide },
    { id: 'studio3d', label: t.nav.studio3d },
    { id: 'terminal', label: t.nav.terminal },
    { id: 'vault', label: t.nav.vault },
    { id: 'api', label: t.nav.api },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#0B0F17]/95">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectSection('ide')}
          className="font-display text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          {t.brand}
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Workspace" className="hidden md:flex items-center gap-6 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'border-cyan-400 text-slate-50'
                    : 'border-transparent text-slate-400 hover:text-slate-100 hover:border-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenAIBuilder}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            {t.nav.aiBuildBtn}
          </button>
        </div>
      </div>
    </header>
  );
};
