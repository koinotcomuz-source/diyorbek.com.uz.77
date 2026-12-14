import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import { Lang, WorkspaceSection } from '../types';

interface HeroShowcaseProps {
  lang: Lang;
  onNavigate: (section: WorkspaceSection) => void;
  onTriggerAI: () => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  lang,
  onNavigate,
  onTriggerAI,
}) => {
  const t = UI_TEXT[lang];
  const [collapsed, setCollapsed] = useState(false);
  const [imgError, setImgError] = useState<Record<string, boolean>>({});

  if (collapsed) {
    return (
      <div className="border-b border-slate-800/80 bg-[#0D131F]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2 sm:px-6">
          <p className="text-xs text-slate-400 truncate">{t.hero.kicker}</p>
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 whitespace-nowrap shrink-0"
          >
            <span>{t.hero.expandHero}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="border-b border-slate-800/80 bg-[#0D131F]">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-cyan-400">
                {t.hero.kicker}
              </p>
              <h1
                className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {t.hero.title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {t.hero.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onTriggerAI}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.ctaAi}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('ide')}
                  className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.hero.ctaIde}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('terminal')}
                  className="rounded-lg border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-slate-500 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.hero.ctaTerminal}
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 tabular-nums">
                <span>1,096+ {t.hero.metrics.commands.replace('1,080+ ', '')}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.metrics.languages}</span>
                <span aria-hidden="true">·</span>
                <span>{t.hero.metrics.render}</span>
              </div>
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-slate-200 whitespace-nowrap shrink-0"
              >
                <span>{t.hero.collapseHero}</span>
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right High-Res 3D Architectural Media Showcase */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <div className="col-span-2 relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 aspect-[16/9]">
              {!imgError.hero ? (
                <img
                  src="/src/assets/images/hero_3d_architecture_1797233110962.jpg"
                  alt="W.Code 3D Obsidian Architecture"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError((p) => ({ ...p, hero: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-950 p-4 text-xs text-slate-300">
                  W.Code 3D Spatial Architecture
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200">
                <span className="font-medium">Three.js PBR Spatial Engine</span>
                <span className="font-mono text-cyan-300 tabular-nums">WebGL2</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 aspect-[16/10]">
              {!imgError.grid ? (
                <img
                  src="/src/assets/images/studio_3d_cyber_grid_1797233110503.jpg"
                  alt="3D Spatial Wireframe Mesh"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError((p) => ({ ...p, grid: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-900 text-xs text-slate-400">
                  3D Mesh Engine
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[11px] font-medium text-slate-200">
                Termux &amp; Kali Shell
              </span>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 aspect-[16/10]">
              {!imgError.core ? (
                <img
                  src="/src/assets/images/studio_3d_quantum_core_1797233110563.jpg"
                  alt="Optical Glass and Titanium Core"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError((p) => ({ ...p, core: true }))}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-900 text-xs text-slate-400">
                  Quantum Optical Core
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17]/80 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2.5 text-[11px] font-medium text-slate-200">
                Python &amp; API Auto-Wire
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
