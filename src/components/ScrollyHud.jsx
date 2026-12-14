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
      {/* Hubtown-inspired Geometric Square Loader Curtain */}
      {is3DActive && !isReady && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 bg-[#020a19] flex flex-col items-center justify-center gap-5"
        >
          <div className="relative w-16 h-16 border border-[#d5e0ff]/25 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-[#d5e0ff] animate-pulse" />
            <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-[#d5e0ff]" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-[#d5e0ff]" />
          </div>
          <div className="text-center space-y-1">
            <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#d5e0ff] uppercase">
              TAHIANTSOA FABIO
            </p>
            <p className="font-code text-[10px] text-[#d5e0ff]/55 tracking-[0.2em] uppercase">
              CHARGEMENT SCÈNE 3D // INITIALISATION
            </p>
          </div>
          <div className="w-40 h-[1px] bg-[#d5e0ff]/15 overflow-hidden">
            <div className="h-full w-2/3 bg-[#d5e0ff] animate-pulse" />
          </div>
        </div>
      )}

      {/* Architectural Viewport Reticule Frame (1px #d5e0ff/10 hairlines) */}
      <div
        aria-hidden="true"
        className="hidden sm:block fixed inset-4 z-30 pointer-events-none border border-[#d5e0ff]/10"
      >
        <span className="absolute -top-1.5 -left-1.5 text-[#d5e0ff]/35 font-code text-[11px] leading-none">+</span>
        <span className="absolute -top-1.5 -right-1.5 text-[#d5e0ff]/35 font-code text-[11px] leading-none">+</span>
        <span className="absolute -bottom-1.5 -left-1.5 text-[#d5e0ff]/35 font-code text-[11px] leading-none">+</span>
        <span className="absolute -bottom-1.5 -right-1.5 text-[#d5e0ff]/35 font-code text-[11px] leading-none">+</span>
      </div>

      {/* Top Hairline Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-[#d5e0ff]/10 pointer-events-none">
        <div
          className="h-full bg-[#d5e0ff] transition-all duration-150"
          style={{
            width: `${Math.max(2, pct)}%`,
            boxShadow: '0 0 12px rgba(213, 224, 255, 0.7)',
          }}
        />
      </div>

      {/* Minimal Architectural Header */}
      <header className="fixed top-4 sm:top-6 left-0 right-0 z-40 px-4 sm:px-8 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => onSelectChapter(0)}
          className="pointer-events-auto hub-glass px-3.5 py-2 flex items-center gap-3 hover:border-[#d5e0ff]/35 transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 bg-[#d5e0ff]" />
          <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#d5e0ff] uppercase">
            FABIO
          </span>
          <span className="hidden sm:inline font-code text-[10px] tracking-[0.16em] text-[#d5e0ff]/55 uppercase border-l border-[#d5e0ff]/15 pl-3">
            {activeChapter.index} / {activeChapter.shortTitle}
          </span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onToggle3D}
            title={is3DActive ? 'Afficher la version lisible sans 3D' : 'Activer la scène 3D'}
            className="hub-glass px-3 py-2 text-[#d5e0ff]/80 hover:text-[#d5e0ff] hover:border-[#d5e0ff]/35 font-code text-[10px] tracking-[0.14em] uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {is3DActive ? <FiEyeOff className="text-xs" /> : <FiLayers className="text-xs" />}
            <span className="hidden sm:inline">{is3DActive ? 'Sans 3D' : 'Vue 3D'}</span>
            <span className="sm:hidden">{is3DActive ? '2D' : '3D'}</span>
          </button>

          <a
            href={CONTACT_INFO.cvUrl}
            download={CONTACT_INFO.cvFilename}
            className="hub-solid-light px-3.5 py-2 font-code text-[10px] font-semibold tracking-[0.16em] uppercase flex items-center gap-1.5"
          >
            <FiDownload className="text-xs" />
            <span>CV</span>
          </a>
        </div>
      </header>

      {/* Desktop Right-Side Architectural Chapter Rail */}
      {is3DActive && (
        <nav
          aria-label="Chapitres du portfolio"
          className="hidden md:flex fixed top-0 bottom-0 right-7 z-40 items-center pointer-events-none"
        >
          <div className="pointer-events-auto hub-glass-deep flex flex-col items-end gap-3 px-3 py-3.5">
            <span className="font-code text-[10px] tabular-nums text-[#d5e0ff]/75 self-center pb-2 border-b border-[#d5e0ff]/15 w-full text-center tracking-[0.14em]">
              {String(pct).padStart(2, '0')}%
            </span>

            {CHAPTERS.map((ch, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(idx)}
                  className="group flex items-center gap-2.5 cursor-pointer"
                  aria-label={`Aller au chapitre ${ch.shortTitle}`}
                >
                  <span
                    className={`font-code text-[10px] uppercase tracking-[0.14em] transition-all duration-200 ${
                      active
                        ? 'text-[#d5e0ff] opacity-100 font-semibold'
                        : 'text-[#d5e0ff]/45 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {ch.shortTitle}
                  </span>
                  <span
                    className={`block transition-all duration-300 ${
                      active
                        ? 'w-2.5 h-2.5 bg-[#d5e0ff] shadow-[0_0_10px_rgba(213,224,255,0.85)]'
                        : 'w-1.5 h-1.5 bg-[#d5e0ff]/25 group-hover:bg-[#d5e0ff]/70'
                    }`}
                  />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onSelectChapter(0)}
              title="Haut de page"
              aria-label="Remonter au début"
              className="mt-1 pt-2 border-t border-[#d5e0ff]/15 w-full flex justify-center text-[#d5e0ff]/60 hover:text-[#d5e0ff] transition-colors cursor-pointer"
            >
              <FiArrowUp className="text-xs" />
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
