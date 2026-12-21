import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { FiArrowLeft, FiX, FiMaximize2, FiChevronsDown, FiSun } from 'react-icons/fi';
import { INNER_PORTFOLIO_CONFIG } from '../config/innerPortfolio';
import InnerPortfolioPage from '../pages/InnerPortfolioPage';

const Desk3DScene = lazy(() => import('./Desk3DScene'));

function detectWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function DeskExperience() {
  const storyRef = useRef(null);
  const iframeRef = useRef(null);

  const [progress, setProgress] = useState(0);
  const [lampOn, setLampOn] = useState(true);
  const [classicOpen, setClassicOpen] = useState(false);
  const [webglOk, setWebglOk] = useState(() => detectWebGLSupport());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 760 : false
  );
  const [calm, setCalm] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 760);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = (e) => setCalm(e.matches);

    window.addEventListener('resize', onResize);
    mq.addEventListener('change', onMotion);
    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotion);
    };
  }, []);

  const showDesk3D = webglOk && !isMobile && !calm;
  const entered = showDesk3D && progress >= 0.96;
  const shouldMountScreen = showDesk3D && progress >= 0.2;
  const scenePaused = entered || classicOpen;

  const toggleLamp = useCallback(() => {
    setLampOn((prev) => !prev);
  }, []);

  const handleProgress = useCallback((p) => {
    setProgress(p);
  }, []);

  const handleWebGLError = useCallback(() => {
    setWebglOk(false);
  }, []);

  const enterScreen = useCallback(() => {
    if (!storyRef.current) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: maxScroll, behavior: 'smooth' });
  }, []);

  const exitScreenToDesk = useCallback(() => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: Math.round(maxScroll * 0.25), behavior: 'smooth' });
  }, []);

  // Dézoom automatique quand on scrolle vers le haut tout en haut de l'iframe interne (même origine)
  useEffect(() => {
    if (!entered) return;
    const iframe = iframeRef.current;
    if (!iframe) return;

    let attachTimer = null;
    let cleanupWheel = null;

    const tryAttach = () => {
      try {
        const win = iframe.contentWindow;
        if (!win) return;
        const onWheel = (e) => {
          if (e.deltaY < -28 && win.scrollY <= 2) {
            exitScreenToDesk();
          }
        };
        win.addEventListener('wheel', onWheel, { passive: true });
        cleanupWheel = () => {
          try {
            win.removeEventListener('wheel', onWheel);
          } catch {
            // ignore cross-origin cleanup errors
          }
        };
      } catch {
        // Cross-origin URL: user exits via the "Retour au bureau 3D" button
      }
    };

    tryAttach();
    attachTimer = setTimeout(tryAttach, 400);

    return () => {
      if (attachTimer) clearTimeout(attachTimer);
      if (cleanupWheel) cleanupWheel();
    };
  }, [entered, exitScreenToDesk]);

  // Escape closes fullscreen/classic view or zooms back out to desk
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (classicOpen) setClassicOpen(false);
        else if (entered) exitScreenToDesk();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [classicOpen, entered, exitScreenToDesk]);

  // Repli direct et propre sur mobile (< 760px), prefers-reduced-motion ou sans WebGL
  if (!showDesk3D) {
    return <InnerPortfolioPage />;
  }

  // Courbes d'opacité identiques à la référence :
  // - intro visible entre 0 et 0.25
  // - notification iPhone visible tant qu'on est devant le bureau (0..0.48)
  // - flash radial autour de 0.88..0.96 à l'entrée de l'écran TV
  const introOpacity = Math.max(0, 1 - progress / 0.25);
  const notifOpacity = Math.max(0, 1 - progress / 0.48);
  const flashOpacity = Math.max(0, 1 - Math.abs(progress - 0.9) / 0.07);

  return (
    <div className="relative w-full min-h-screen bg-[#0c0a14] text-[#f4f2ff]">
      {/* Barre de progression violette en haut */}
      <div
        id="bar"
        className="fixed top-0 left-0 h-[2px] w-full bg-[#c4b5fd] origin-left z-30 pointer-events-none"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Notification style iPhone (Dynamic Island / Bannière iOS) en haut au centre */}
      {!entered && !classicOpen && (
        <div
          style={{ opacity: notifOpacity }}
          className="fixed top-4 inset-x-0 z-30 flex justify-center px-4 pointer-events-none transition-opacity duration-200"
        >
          <div className="pointer-events-auto flex items-center gap-3 rounded-[22px] bg-[#141122]/85 backdrop-blur-2xl border border-white/15 px-3.5 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] max-w-md">
            <div className="w-8 h-8 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center shrink-0 text-[#c4b5fd]">
              <FiChevronsDown className="text-base animate-bounce" />
            </div>

            <div className="min-w-0 leading-tight">
              <p className="text-xs font-semibold text-white tracking-[-0.01em]">
                Scrollez pour entrer dans l&apos;écran
              </p>
              <p className="text-[11px] text-[#a49eb8] mt-0.5">
                Cliquez la lampe du bureau pour l&apos;allumer / l&apos;éteindre
              </p>
            </div>

            <button
              type="button"
              onClick={toggleLamp}
              aria-pressed={lampOn}
              aria-label={lampOn ? 'Éteindre la lampe' : 'Allumer la lampe'}
              title={lampOn ? 'Lampe allumée — cliquer pour éteindre' : 'Lampe éteinte — cliquer pour allumer'}
              className={`ml-1 w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                lampOn
                  ? 'bg-[#ffb054]/20 border-[#ffb054]/60 text-[#ffb054] shadow-[0_0_14px_rgba(255,176,84,0.45)]'
                  : 'bg-white/[0.04] border-white/15 text-[#a49eb8]/60 hover:text-white'
              }`}
            >
              <FiSun className="text-sm" />
            </button>
          </div>
        </div>
      )}

      {/* Barre inférieure Bureau de Nuit (sans bouton lampe) */}
      <div
        id="bottom-bar"
        className={`fixed bottom-0 left-[5%] right-[5%] py-[18px] pb-[calc(18px+env(safe-area-inset-bottom,0px))] flex items-center justify-start z-20 transition-opacity duration-300 ${
          entered || classicOpen ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-none'
        }`}
      >
        <button
          id="classicbtn"
          type="button"
          onClick={() => setClassicOpen(true)}
          className="desk-pill-btn pointer-events-auto inline-flex items-center gap-2"
        >
          <FiMaximize2 className="text-xs text-[#c4b5fd]" />
          <span>Version classique</span>
        </button>
      </div>

      {/* Zone de défilement GSAP ScrollTrigger -> Zoom dans l'écran TV */}
      <div ref={storyRef} id="story" className="relative h-[440vh]">
        <div id="stage" className="fixed inset-0 h-screen w-full overflow-hidden">
          <Suspense fallback={<div className="absolute inset-0 bg-[#0c0a14]" />}>
            <Desk3DScene
              storyRef={storyRef}
              lampOn={lampOn}
              paused={scenePaused}
              onToggleLamp={toggleLamp}
              onEnterScreen={enterScreen}
              onProgress={handleProgress}
              onWebGLError={handleWebGLError}
            />
          </Suspense>

          {/* Hero Intro à gauche */}
          <div
            id="intro"
            style={{
              opacity: introOpacity,
              pointerEvents: progress > 0.25 || entered ? 'none' : 'auto',
            }}
            className="absolute left-[6%] top-1/2 -translate-y-1/2 max-w-[28rem] z-10 transition-opacity duration-150"
          >
            <div className="desk-eyebrow mb-4">
              <span className="font-code text-xs tracking-[0.14em] uppercase text-[#a49eb8]">
                PORTFOLIO INTERACTIF
              </span>
            </div>
            <h1 className="font-display font-extrabold leading-[1.02] tracking-[-0.03em] text-[clamp(42px,5.2vw,68px)] mb-4 drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)]">
              Fabio
              <span className="block font-bold text-[clamp(32px,4vw,50px)]">
                Rakotoharimanga
              </span>
            </h1>
            <p className="text-[#a49eb8] text-base">
              Développeur Full-Stack Web &amp; Mobile
            </p>
          </div>

          {/* Flash de transition à l'entrée de l'écran TV */}
          <div
            id="flash"
            style={{
              opacity: flashOpacity,
              background: 'radial-gradient(circle, #fff, #8b9bff 40%, transparent 75%)',
            }}
            className="absolute inset-0 pointer-events-none z-[25]"
          />

          {/* Conteneur interactif isolé de l'autre portfolio à l'intérieur de l'écran TV */}
          <div
            aria-hidden={!entered}
            className={`absolute inset-0 z-20 bg-[#0b0f19] transition-opacity duration-500 ${
              entered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            {entered && (
              <div className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50 flex items-center gap-2">
                <button
                  type="button"
                  onClick={exitScreenToDesk}
                  className="desk-pill-btn inline-flex items-center gap-2 !min-h-[36px] !px-3.5 text-xs font-code shadow-2xl"
                >
                  <FiArrowLeft className="text-[#ffb054]" />
                  <span>Retour au bureau 3D</span>
                </button>
              </div>
            )}

            {shouldMountScreen && (
              <iframe
                ref={iframeRef}
                src={INNER_PORTFOLIO_CONFIG.url}
                title={INNER_PORTFOLIO_CONFIG.title}
                className="w-full h-full border-0 bg-[#0b0f19]"
                style={{ pointerEvents: entered ? 'auto' : 'none' }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mode Version Classique plein écran (bouton en bas à gauche) */}
      {classicOpen && (
        <div className="fixed inset-0 z-50 bg-[#0b0f19] overflow-y-auto">
          <button
            type="button"
            onClick={() => setClassicOpen(false)}
            className="fixed top-4 right-4 z-[60] desk-pill-btn inline-flex items-center gap-1.5"
          >
            <FiX />
            <span>Fermer la version classique</span>
          </button>
          <InnerPortfolioPage />
        </div>
      )}
    </div>
  );
}
