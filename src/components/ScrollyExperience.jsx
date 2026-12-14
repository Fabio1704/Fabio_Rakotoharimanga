import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { FiExternalLink, FiChevronDown, FiShield, FiSliders, FiUserCheck, FiLayers } from 'react-icons/fi';
import { CHAPTERS } from '../data/portfolioChapters';
import ScrollyHud from './ScrollyHud';
import ContactFormCard from './ContactFormCard';
import StaticFallbackPortfolio from './StaticFallbackPortfolio';

const MonolithScene = lazy(() => import('./MonolithScene'));

const CHAPTER_SCROLL_TARGETS = [0.0, 0.28, 0.5, 0.73, 0.98];

function getChapterIndex(progress) {
  for (let i = 0; i < CHAPTERS.length; i++) {
    const [min, max] = CHAPTERS[i].range;
    if (progress >= min && (progress < max || i === CHAPTERS.length - 1)) {
      return i;
    }
  }
  return 0;
}

function detectWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function ScrollyExperience() {
  const scrollContainerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [webglOk, setWebglOk] = useState(() => detectWebGLSupport());
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [manual2D, setManual2D] = useState(false);

  const is3DActive = webglOk && !reducedMotion && !manual2D;
  const activeChapterIdx = getChapterIndex(progress);
  const activeChapter = CHAPTERS[activeChapterIdx] || CHAPTERS[0];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!is3DActive || isReady) return;
    const timer = setTimeout(() => setIsReady(true), 1800);
    return () => clearTimeout(timer);
  }, [is3DActive, isReady]);

  const handleProgressChange = useCallback((p) => {
    setProgress(p);
  }, []);

  const handleReady = useCallback(() => {
    setIsReady(true);
  }, []);

  const handleWebGLError = useCallback(() => {
    setWebglOk(false);
    setIsReady(true);
  }, []);

  const scrollToChapter = useCallback(
    (idx) => {
      if (!is3DActive) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const targetRatio = CHAPTER_SCROLL_TARGETS[idx] ?? 0;
      window.scrollTo({
        top: Math.round(maxScroll * targetRatio),
        behavior: 'smooth',
      });
    },
    [is3DActive]
  );

  const toggle3D = useCallback(() => {
    setManual2D((prev) => !prev);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (!is3DActive) {
    return (
      <>
        <ScrollyHud
          progress={0}
          activeChapterIdx={0}
          isReady={true}
          is3DActive={false}
          onToggle3D={toggle3D}
          onSelectChapter={scrollToChapter}
        />
        <StaticFallbackPortfolio />
      </>
    );
  }

  const isRightAligned = activeChapterIdx === 2;
  const isBottomCenter = activeChapterIdx === 4;

  return (
    <div ref={scrollContainerRef} className="relative min-h-[540vh] w-full bg-[#020a19]">
      {/* Hubtown cobalt ambient radial aura behind 3D canvas */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none hub-ambient-glow opacity-75"
      />

      {/* Fixed 3D WebGL Canvas (loaded progressively) */}
      <Suspense fallback={null}>
        <MonolithScene
          scrollTriggerRef={scrollContainerRef}
          onProgressChange={handleProgressChange}
          onReady={handleReady}
          onWebGLError={handleWebGLError}
        />
      </Suspense>

      {/* Architectural HUD */}
      <ScrollyHud
        progress={progress}
        activeChapterIdx={activeChapterIdx}
        isReady={isReady}
        is3DActive={true}
        onToggle3D={toggle3D}
        onSelectChapter={scrollToChapter}
      />

      {/* Editorial Overlay Stage */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-end md:justify-center px-4 sm:px-10 lg:px-16 pb-14 md:pb-8 pt-16">
        <div
          aria-hidden="true"
          className="md:hidden fixed inset-x-0 bottom-0 h-[58vh] bg-gradient-to-t from-[#020a19] via-[#020a19]/90 to-transparent -z-10 pointer-events-none"
        />

        <div
          className={`w-full max-w-6xl mx-auto flex flex-col ${
            isBottomCenter
              ? 'items-center md:justify-end md:h-full md:pb-6'
              : isRightAligned
              ? 'md:items-end md:pr-14'
              : 'md:items-start'
          }`}
        >
          {/* CHAPTER 01: ÉVEIL */}
          {activeChapterIdx === 0 && (
            <article className="max-w-xl max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-4 sm:space-y-5 pointer-events-auto">
              <p className="font-code text-[10px] sm:text-[11px] tracking-[0.2em] text-[#d5e0ff]/70 uppercase">
                {activeChapter.kicker}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[0.95] text-[#d5e0ff]">
                {activeChapter.title}
              </h1>
              <p className="text-sm sm:text-base text-[#d5e0ff]/75 leading-relaxed max-w-md font-light">
                {activeChapter.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#d5e0ff]/15">
                <button
                  type="button"
                  onClick={() => scrollToChapter(1)}
                  className="hub-solid-light inline-flex items-center gap-2 px-4 py-2 font-code text-[11px] tracking-[0.16em] uppercase cursor-pointer"
                >
                  <span>Explorer</span>
                  <FiChevronDown className="text-xs" />
                </button>
                <span className="font-code text-[10px] tracking-[0.16em] text-[#d5e0ff]/45 hidden sm:inline">
                  {activeChapter.meta}
                </span>
              </div>
            </article>
          )}

          {/* CHAPTER 02: ARCHITECTURE */}
          {activeChapterIdx === 1 && (
            <article className="max-w-md max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-3 sm:space-y-4 pointer-events-auto">
              <p className="font-code text-[10px] sm:text-[11px] tracking-[0.2em] text-[#d5e0ff]/65 uppercase">
                {activeChapter.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#d5e0ff]">
                {activeChapter.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#d5e0ff]/70 leading-relaxed font-light">
                {activeChapter.subtitle}
              </p>
              <div className="divide-y divide-[#d5e0ff]/15 border-y border-[#d5e0ff]/15 hub-glass">
                {activeChapter.layers.map((layer) => (
                  <div key={layer.label} className="px-4 py-3">
                    <div className="font-code text-[10px] tracking-[0.16em] text-[#d5e0ff]/60 uppercase">
                      {layer.label}
                    </div>
                    <div className="text-xs sm:text-sm text-[#d5e0ff] mt-1 font-normal">
                      {layer.stack}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* CHAPTER 03: CAP BUDGET MADAGASCAR */}
          {activeChapterIdx === 2 && (
            <article className="max-w-lg w-full max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-3 sm:space-y-4 pointer-events-auto">
              <div className="space-y-1.5">
                <p className="font-code text-[10px] sm:text-[11px] tracking-[0.16em] text-[#d5e0ff]/65 uppercase">
                  {activeChapter.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#d5e0ff]">
                  {activeChapter.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#d5e0ff]/75 leading-relaxed font-light">
                  {activeChapter.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#d5e0ff]/15 divide-y sm:divide-y-0 sm:gap-px bg-[#d5e0ff]/15">
                {activeChapter.specs.map((spec, idx) => {
                  const icons = [<FiSliders />, <FiUserCheck />, <FiLayers />, <FiShield />];
                  return (
                    <div key={spec.title} className="p-3 sm:p-3.5 bg-[#020a19]/90 backdrop-blur-md">
                      <div className="flex items-center gap-1.5 font-code text-[10px] tracking-[0.16em] text-[#d5e0ff] uppercase">
                        {icons[idx]}
                        <span>{spec.title}</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#d5e0ff]/70 leading-snug mt-1.5 font-light">
                        {spec.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={activeChapter.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hub-solid-light inline-flex items-center gap-2 px-4 py-2.5 font-code text-[11px] font-semibold uppercase tracking-[0.16em]"
                >
                  <span>Ouvrir le site</span>
                  <FiExternalLink className="text-xs" />
                </a>
              </div>
            </article>
          )}

          {/* CHAPTER 04: FAMATSIANA.MG & SALES TRACKER PRO */}
          {activeChapterIdx === 3 && (
            <article className="max-w-md w-full max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-3 sm:space-y-4 pointer-events-auto">
              <div>
                <p className="font-code text-[10px] sm:text-[11px] tracking-[0.2em] text-[#d5e0ff]/65 uppercase">
                  {activeChapter.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#d5e0ff] mt-1">
                  {activeChapter.title}
                </h2>
              </div>

              <div className="divide-y divide-[#d5e0ff]/15 border border-[#d5e0ff]/15 hub-glass-deep">
                {activeChapter.projects.map((p) => (
                  <div key={p.name} className="p-3.5 sm:p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-code text-[10px] tracking-[0.16em] text-[#d5e0ff]/60 uppercase">
                        {p.code}
                      </span>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-code text-[10px] tracking-[0.14em] uppercase text-[#d5e0ff] hover:underline"
                        >
                          <span>Visiter</span>
                          <FiExternalLink />
                        </a>
                      )}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#d5e0ff]">
                      {p.name}
                    </h3>
                    <p className="text-xs text-[#d5e0ff]/75 leading-relaxed font-light">
                      {p.summary}
                    </p>
                    <p className="font-code text-[10px] text-[#d5e0ff]/50 pt-1">{p.stack}</p>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* CHAPTER 05: CONVERGENCE & CONTACT */}
          {activeChapterIdx === 4 && (
            <article className="w-full max-w-2xl max-h-[calc(100dvh-7.5rem)] md:max-h-[calc(100dvh-4.5rem)] overflow-y-auto space-y-3 sm:space-y-4 pointer-events-auto">
              <div className="text-center space-y-1.5">
                <p className="font-code text-[10px] sm:text-[11px] tracking-[0.2em] text-[#d5e0ff]/65 uppercase">
                  {activeChapter.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#d5e0ff]">
                  {activeChapter.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#d5e0ff]/70 max-w-lg mx-auto font-light">
                  {activeChapter.subtitle}
                </p>
              </div>
              <ContactFormCard compact />
            </article>
          )}
        </div>
      </div>

      {/* Mobile Bottom Architectural Scrubber Bar */}
      <nav
        aria-label="Navigation chapitres mobile"
        className="md:hidden fixed bottom-2.5 inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
      >
        <div className="pointer-events-auto hub-glass-deep flex items-center gap-2.5 px-3 py-1.5 shadow-2xl">
          <span className="font-code text-[10px] tabular-nums text-[#d5e0ff]/60">
            {activeChapter.index}/05
          </span>
          <div className="flex items-center gap-1.5">
            {CHAPTERS.map((ch, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  aria-label={`Chapitre ${ch.shortTitle}`}
                  className={`h-1.5 transition-all duration-300 cursor-pointer ${
                    active ? 'w-5 bg-[#d5e0ff]' : 'w-1.5 bg-[#d5e0ff]/25'
                  }`}
                />
              );
            })}
          </div>
          <span className="font-code text-[10px] uppercase tracking-[0.12em] text-[#d5e0ff] truncate max-w-[92px]">
            {activeChapter.shortTitle}
          </span>
        </div>
      </nav>
    </div>
  );
}
