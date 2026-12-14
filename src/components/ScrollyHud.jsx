import React from 'react';
import { FiDownload, FiEyeOff, FiLayers, FiArrowUp } from 'react-icons/fi';
import { CHAPTERS, CONTACT_INFO } from '../data/portfolioChapters';

export default function ScrollyHud({
  progress,
  activeChapterIdx,
  isReady,
  is3DActive,
  onToggle3D,
  onSelectChapter,
}) {
  const activeChapter = CHAPTERS[activeChapterIdx] || CHAPTERS[0];
  const pct = Math.round(progress * 100);

  return (
    <>
      {/* Progressive Loading Curtain */}
      {is3DActive && !isReady && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 bg-[#060911] flex flex-col items-center justify-center gap-4 transition-opacity duration-500"
        >
          <div className="w-12 h-12 rounded-xl border border-[#38bdf8]/40 bg-[#0d1424] flex items-center justify-center animate-pulse">
            <FiLayers className="text-[#38bdf8] text-xl" />
          </div>
          <div className="text-center space-y-1.5">
            <p className="font-display text-lg font-bold tracking-wide text-white">
              TAHIANTSOA FABIO
            </p>
            <p className="font-code text-xs text-slate-400 tracking-widest uppercase">
              Initialisation de la sculpture 3D...
            </p>
          </div>
          <div className="w-44 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-gradient-to-r from-[#38bdf8] to-[#10b981] animate-pulse rounded-full" />
          </div>
        </div>
      )}

      {/* Top Scroll Scrubbing Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-white/5 pointer-events-none">
        <div
          className="h-full transition-colors duration-300"
          style={{
            width: `${Math.max(2, pct)}%`,
            backgroundColor: activeChapter.accent,
            boxShadow: `0 0 12px ${activeChapter.accent}`,
          }}
        />
      </div>

      {/* Minimal Floating Header */}
      <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-8 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => onSelectChapter(0)}
          className="pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#060911]/70 backdrop-blur-md border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
        >
          <span
            className="w-2 h-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: activeChapter.accent }}
          />
          <span className="font-display text-xs sm:text-sm font-bold tracking-wider text-white">
            FABIO
          </span>
          <span className="hidden sm:inline font-code text-[11px] text-slate-400">
            // {activeChapter.index} {activeChapter.shortTitle}
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggle3D}
            title={is3DActive ? 'Afficher la version lisible sans 3D' : 'Activer la scène 3D'}
            className="px-2.5 sm:px-3 py-1.5 rounded-full bg-[#060911]/70 backdrop-blur-md border border-white/10 hover:border-white/25 text-slate-300 hover:text-white font-code text-[10px] sm:text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {is3DActive ? <FiEyeOff className="text-xs" /> : <FiLayers className="text-xs" />}
            <span className="hidden sm:inline">{is3DActive ? 'Sans 3D' : 'Vue 3D'}</span>
            <span className="sm:hidden">{is3DActive ? '2D' : '3D'}</span>
          </button>

          <a
            href={CONTACT_INFO.cvUrl}
            download={CONTACT_INFO.cvFilename}
            className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white font-code text-[10px] sm:text-[11px] flex items-center gap-1.5 transition-colors"
          >
            <FiDownload className="text-xs text-[#10b981]" />
            <span>CV</span>
          </a>
        </div>
      </header>

      {/* Desktop Right-Side Chapter Rail (sm+ and 3D mode) */}
      {is3DActive && (
        <nav
          aria-label="Chapitres du portfolio"
          className="hidden md:flex fixed top-0 bottom-0 right-5 z-40 items-center pointer-events-none"
        >
          <div className="pointer-events-auto flex flex-col items-end gap-2.5 bg-[#060911]/60 backdrop-blur-xl border border-white/10 rounded-2xl px-2.5 py-3 shadow-2xl">
            <span className="font-code text-[10px] text-slate-400 self-center pb-1 border-b border-white/10 w-full text-center">
              {String(pct).padStart(2, '0')}%
            </span>

            {CHAPTERS.map((ch, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(idx)}
                  className="group flex items-center gap-2 cursor-pointer"
                  aria-label={`Aller au chapitre ${ch.shortTitle}`}
                >
                  <span
                    className={`font-code text-[10px] tracking-wider transition-all duration-200 ${
                      active
                        ? 'text-white opacity-100 font-semibold'
                        : 'text-slate-400 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {ch.shortTitle}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      active ? 'w-3 h-3' : 'w-2 h-2 bg-white/25 group-hover:bg-white/60'
                    }`}
                    style={active ? { backgroundColor: ch.accent, boxShadow: `0 0 10px ${ch.accent}` } : undefined}
                  />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onSelectChapter(0)}
              title="Haut de page"
              aria-label="Remonter au début"
              className="mt-1 pt-2 border-t border-white/10 w-full flex justify-center text-slate-400 hover:text-[#38bdf8] transition-colors cursor-pointer"
            >
              <FiArrowUp className="text-xs" />
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
