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

  // Safety timeout so loading overlay never stalls on slow devices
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

  const scrollToChapter = useCallback((idx) => {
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
  }, [is3DActive]);

  const toggle3D = useCallback(() => {
    setManual2D((prev) => !prev);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Render crisp 2D fallback when reduced motion, no WebGL, or user toggled Sans 3D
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

  // Side alignment alternates cleanly to never mask the 3D monolith on desktop
  const isRightAligned = activeChapterIdx === 2;
  const isBottomCenter = activeChapterIdx === 4;

  return (
    <div ref={scrollContainerRef} className="relative min-h-[540vh] w-full bg-[#060911]">
      {/* Fixed 3D WebGL Canvas (loaded progressively via React.lazy) */}
      <Suspense fallback={null}>
        <MonolithScene
          scrollTriggerRef={scrollContainerRef}
          onProgressChange={handleProgressChange}
          onReady={handleReady}
          onWebGLError={handleWebGLError}
        />
      </Suspense>

      {/* HUD: Loader, Progress Bar, Header & Desktop Chapter Rail */}
      <ScrollyHud
        progress={progress}
        activeChapterIdx={activeChapterIdx}
        isReady={isReady}
        is3DActive={true}
        onToggle3D={toggle3D}
        onSelectChapter={scrollToChapter}
      />

      {/* Fixed Editorial Overlay Stage */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-end md:justify-center px-4 sm:px-8 lg:px-14 pb-14 md:pb-8 pt-16">
        {/* Subtle gradient scrim on mobile bottom so text stays readable while top 3D sculpture remains clear */}
        <div
          aria-hidden="true"
          className="md:hidden fixed inset-x-0 bottom-0 h-[58vh] bg-gradient-to-t from-[#060911] via-[#060911]/88 to-transparent -z-10 pointer-events-none"
        />

        <div
          className={`w-full max-w-6xl mx-auto flex flex-col ${
            isBottomCenter
              ? 'items-center md:justify-end md:h-full md:pb-6'
              : isRightAligned
              ? 'md:items-end md:pr-12'
              : 'md:items-start'
          }`}
        >
          {/* CHAPTER 01: ÉVEIL */}
          {activeChapterIdx === 0 && (
            <article className="max-w-lg max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-3 sm:space-y-5 pointer-events-auto">
              <p className="font-code text-[10px] sm:text-xs tracking-[0.2em] text-[#38bdf8] uppercase">
                {activeChapter.kicker}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.98] text-white">
                {activeChapter.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
                {activeChapter.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToChapter(1)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 font-code text-[11px] tracking-wider text-white uppercase transition-colors cursor-pointer"
                >
                  <span>Défiler pour explorer</span>
                  <FiChevronDown className="text-[#38bdf8] animate-bounce" />
                </button>
                <span className="font-code text-[11px] text-slate-400 hidden sm:inline">
                  {activeChapter.meta}
                </span>
              </div>
            </article>
          )}

          {/* CHAPTER 02: ARCHITECTURE */}
          {activeChapterIdx === 1 && (
            <article className="max-w-md max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-3 sm:space-y-4 pointer-events-auto">
              <p className="font-code text-[10px] sm:text-xs tracking-[0.2em] text-[#818cf8] uppercase">
                {activeChapter.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.0] text-white">
                {activeChapter.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeChapter.subtitle}
              </p>
              <div className="space-y-2 pt-1">
                {activeChapter.layers.map((layer) => (
                  <div
                    key={layer.label}
                    className="px-3.5 py-2.5 rounded-xl bg-[#060911]/75 backdrop-blur-md border border-white/10"
                  >
                    <div
                      className="font-code text-[10px] font-semibold uppercase tracking-wider"
                      style={{ color: layer.color }}
                    >
                      // {layer.label}
                    </div>
                    <div className="text-xs text-slate-200 mt-0.5">{layer.stack}</div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* CHAPTER 03: CAP BUDGET MADAGASCAR */}
          {activeChapterIdx === 2 && (
            <article className="max-w-lg w-full max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-2.5 sm:space-y-4 pointer-events-auto">
              <div className="space-y-1.5">
                <p className="font-code text-[10px] sm:text-xs tracking-[0.16em] text-[#34d399] uppercase">
                  {activeChapter.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.02] text-white">
                  {activeChapter.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeChapter.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeChapter.specs.map((spec, idx) => {
                  const icons = [<FiSliders />, <FiUserCheck />, <FiLayers />, <FiShield />];
                  return (
                    <div
                      key={spec.title}
                      className="p-2.5 sm:p-3 rounded-xl bg-[#060911]/75 backdrop-blur-md border border-[#10b981]/25"
                    >
                      <div className="flex items-center gap-1.5 font-code text-[10px] text-[#34d399] font-semibold uppercase">
                        {icons[idx]}
                        <span>{spec.title}</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-300 leading-snug mt-1">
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
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#10b981] hover:bg-[#34d399] text-[#060911] font-code text-xs font-bold uppercase tracking-wider transition-colors shadow-[0_0_24px_rgba(16,185,129,0.35)]"
                >
                  <span>Ouvrir l&apos;application</span>
                  <FiExternalLink />
                </a>
              </div>
            </article>
          )}

          {/* CHAPTER 04: FAMATSIANA.MG & SALES TRACKER PRO */}
          {activeChapterIdx === 3 && (
            <article className="max-w-md w-full max-h-[calc(100dvh-7.5rem)] md:max-h-none overflow-y-auto space-y-2.5 sm:space-y-4 pointer-events-auto">
              <div>
                <p className="font-code text-[10px] sm:text-xs tracking-[0.2em] text-[#f59e0b] uppercase">
                  {activeChapter.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.02] text-white mt-1">
                  {activeChapter.title}
                </h2>
              </div>

              <div className="space-y-2.5">
                {activeChapter.projects.map((p) => (
                  <div
                    key={p.name}
                    className="p-3.5 sm:p-4 rounded-xl bg-[#060911]/78 backdrop-blur-md border border-white/10 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-code text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color: p.accent }}
                      >
                        {p.code}
                      </span>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-code text-[10px] text-[#818cf8] hover:text-white transition-colors"
                        >
                          <span>Voir</span>
                          <FiExternalLink />
                        </a>
                      )}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {p.name}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{p.summary}</p>
                    <p className="font-code text-[10px] text-slate-400 pt-1">{p.stack}</p>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* CHAPTER 05: CONVERGENCE & CONTACT */}
          {activeChapterIdx === 4 && (
            <article className="w-full max-w-2xl max-h-[calc(100dvh-7.5rem)] md:max-h-[calc(100dvh-4.5rem)] overflow-y-auto space-y-2.5 sm:space-y-4 pointer-events-auto">
              <div className="text-center space-y-1.5">
                <p className="font-code text-[10px] sm:text-xs tracking-[0.2em] text-[#38bdf8] uppercase">
                  {activeChapter.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {activeChapter.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
                  {activeChapter.subtitle}
                </p>
              </div>
              <ContactFormCard compact />
            </article>
          )}
        </div>
      </div>

      {/* Mobile Bottom Chapter Scrubber Pill */}
      <nav
        aria-label="Navigation chapitres mobile"
        className="md:hidden fixed bottom-2.5 inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
      >
        <div className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#060911]/80 backdrop-blur-xl border border-white/10 shadow-xl">
          <span className="font-code text-[10px] text-slate-400">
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
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-5' : 'w-2 bg-white/25'
                  }`}
                  style={active ? { backgroundColor: ch.accent } : undefined}
                />
              );
            })}
          </div>
          <span className="font-code text-[10px] text-white font-medium truncate max-w-[90px]">
            {activeChapter.shortTitle}
          </span>
        </div>
      </nav>
    </div>
  );
}
