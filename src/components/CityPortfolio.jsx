import React, { useState, useRef, useCallback, Suspense, lazy } from 'react';
import { FiDownload, FiExternalLink, FiChevronDown, FiEyeOff, FiLayers } from 'react-icons/fi';
import { CV_PROFILE, CITY_DISTRICTS } from '../data/cvCityData';
import ContactFormCard from './ContactFormCard';

const CityScene = lazy(() => import('./CityScene'));

export default function CityPortfolio() {
  const barRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [show3D, setShow3D] = useState(true);

  const handleProgress = useCallback((p) => {
    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${p})`;
    }
    const idx = Math.min(CITY_DISTRICTS.length - 1, Math.round(p * (CITY_DISTRICTS.length - 1)));
    setActiveIdx((prev) => (prev !== idx ? idx : prev));
  }, []);

  const handleWebGLError = useCallback(() => {
    setShow3D(false);
  }, []);

  const scrollToDistrict = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const intro = CITY_DISTRICTS[0];
  const webDistrict = CITY_DISTRICTS[1];
  const mobileDistrict = CITY_DISTRICTS[2];
  const dataDistrict = CITY_DISTRICTS[3];
  const projectsDistrict = CITY_DISTRICTS[4];
  const educationDistrict = CITY_DISTRICTS[5];
  const contactDistrict = CITY_DISTRICTS[6];

  return (
    <div className="relative min-h-screen w-full text-[#fff6ee]">
      {/* Top Scroll Progress Bar */}
      <div
        ref={barRef}
        id="bar"
        className="fixed left-0 w-full h-1 bg-[#ffb36b] origin-left z-30 pointer-events-none"
        style={{ top: 'env(safe-area-inset-top, 0px)', transform: 'scaleX(0)' }}
      />

      {/* Minimal Floating Top Header */}
      <header className="fixed top-3 left-0 right-0 z-20 px-4 sm:px-8 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => scrollToDistrict('intro')}
          className="pointer-events-auto city-card px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold tracking-wide cursor-pointer"
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: CITY_DISTRICTS[activeIdx]?.hue || '#ffb36b' }}
          />
          <span>{CV_PROFILE.fullName}</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShow3D((v) => !v)}
            className="city-card px-3 py-1.5 rounded-full text-xs text-[#fff6ee]/85 hover:text-[#ffb36b] flex items-center gap-1.5 transition-colors cursor-pointer"
            title={show3D ? 'Masquer la 3D' : 'Afficher la ville 3D'}
          >
            {show3D ? <FiEyeOff className="text-xs" /> : <FiLayers className="text-xs" />}
            <span className="hidden sm:inline">{show3D ? 'Sans 3D' : 'Ville 3D'}</span>
          </button>

          <a
            href={CV_PROFILE.cvUrl}
            download={CV_PROFILE.cvFilename}
            className="px-3.5 py-1.5 rounded-full bg-[#ffb36b] hover:bg-[#ffc68f] text-[#201836] font-bold text-xs flex items-center gap-1.5 transition-colors shadow-lg"
          >
            <FiDownload className="text-xs" />
            <span>CV</span>
          </a>
        </div>
      </header>

      {/* Subtle Desktop Right District Navigation Dots */}
      <nav
        aria-label="Quartiers de la ville"
        className="hidden md:flex fixed top-0 bottom-0 right-5 z-20 items-center pointer-events-none"
      >
        <div className="pointer-events-auto city-card rounded-full py-3 px-2 flex flex-col items-center gap-2.5">
          {CITY_DISTRICTS.map((d, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => scrollToDistrict(d.id)}
                title={d.label}
                aria-label={`Aller à ${d.label}`}
                className="group relative flex items-center cursor-pointer"
              >
                <span className="pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded-full bg-[#201836]/95 border border-[#ffb36b]/30 text-xs whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                  {d.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active ? 'w-3 h-3' : 'w-2 h-2 bg-white/30 group-hover:bg-white/65'
                  }`}
                  style={active ? { backgroundColor: d.hue, boxShadow: `0 0 10px ${d.hue}` } : undefined}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Fixed 3D City Scene */}
      {show3D && (
        <Suspense fallback={null}>
          <CityScene onProgress={handleProgress} onWebGLError={handleWebGLError} />
        </Suspense>
      )}

      {/* 7 Scrolling Chapters Over the 3D City */}
      <main className="relative z-10">
        {/* 1. Intro */}
        <section id={intro.id} className="min-h-[115vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
          <article className="city-card w-full max-w-[27rem] p-6 sm:p-8 rounded-[20px] space-y-4">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#ffb36b]">
              {CV_PROFILE.role} · Antananarivo
            </span>
            <h1 className="text-[clamp(32px,4.5vw,54px)] font-bold leading-[1.05] tracking-[-0.02em]">
              {CV_PROFILE.headline}
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#fff6ee]/90 leading-relaxed">
              {CV_PROFILE.bio}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToDistrict('web')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ffb36b] hover:bg-[#ffc68f] text-[#201836] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>Visiter la ville</span>
                <FiChevronDown />
              </button>
              <a
                href={CV_PROFILE.cvUrl}
                download={CV_PROFILE.cvFilename}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ffb36b] text-[#ffb36b] hover:bg-[#ffb36b]/15 font-semibold text-xs sm:text-sm transition-colors"
              >
                <FiDownload className="text-xs" />
                <span>Télécharger CV</span>
              </a>
            </div>
          </article>
        </section>

        {/* 2. Quartier Web & Langages */}
        <section id={webDistrict.id} className="min-h-[120vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
          <article className="city-card w-full max-w-[27rem] p-6 sm:p-8 rounded-[20px]">
            <span className="text-xs font-mono uppercase tracking-widest text-[#f2a65a]">
              Quartier 01
            </span>
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] mt-1 mb-3">
              {webDistrict.title}
            </h2>
            <p className="text-sm sm:text-base text-[#fff6ee]/85 leading-relaxed">
              {webDistrict.description}
            </p>
            <ul className="flex flex-wrap gap-2 mt-5">
              {webDistrict.skills.map((s) => (
                <li key={s} className="city-pill">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* 3. Quartier Mobile & Jeu */}
        <section id={mobileDistrict.id} className="min-h-[120vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
          <article className="city-card w-full max-w-[26rem] p-6 sm:p-8 rounded-[20px]">
            <span className="text-xs font-mono uppercase tracking-widest text-[#4fa8ff]">
              Quartier 02
            </span>
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] mt-1 mb-3">
              {mobileDistrict.title}
            </h2>
            <p className="text-sm sm:text-base text-[#fff6ee]/85 leading-relaxed">
              {mobileDistrict.description}
            </p>
            <ul className="flex flex-wrap gap-2 mt-5">
              {mobileDistrict.skills.map((s) => (
                <li key={s} className="city-pill !border-[#4fa8ff]">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* 4. Quartier Données, DevOps & Architecture */}
        <section id={dataDistrict.id} className="min-h-[120vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
          <article className="city-card w-full max-w-[27rem] p-6 sm:p-8 rounded-[20px]">
            <span className="text-xs font-mono uppercase tracking-widest text-[#56d6a0]">
              Quartier 03
            </span>
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] mt-1 mb-3">
              {dataDistrict.title}
            </h2>
            <p className="text-sm sm:text-base text-[#fff6ee]/85 leading-relaxed">
              {dataDistrict.description}
            </p>
            <ul className="flex flex-wrap gap-2 mt-5">
              {dataDistrict.skills.map((s) => (
                <li key={s} className="city-pill !border-[#56d6a0]">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* 5. Quartier Projets & Expériences */}
        <section id={projectsDistrict.id} className="min-h-[125vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
          <article className="city-card w-full max-w-[32rem] p-5 sm:p-7 rounded-[20px] space-y-3.5">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#c78bff]">
                Quartier 04
              </span>
              <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.05] tracking-[-0.02em] mt-1">
                {projectsDistrict.title}
              </h2>
            </div>

            <div className="space-y-3">
              {projectsDistrict.projects.map((p) => (
                <div
                  key={p.name}
                  className="p-3.5 rounded-xl bg-[#161028]/65 border border-[#c78bff]/25 space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-sm sm:text-base text-[#fff6ee]">{p.name}</strong>
                    <span className="text-[11px] font-mono text-[#ffb36b]">{p.badge}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#fff6ee]/85 leading-relaxed">
                    {p.description}
                  </p>
                  {p.tech && (
                    <p className="text-[11px] font-mono text-[#c78bff]/90 pt-0.5">{p.tech}</p>
                  )}
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ffb36b] hover:underline pt-1"
                    >
                      <span>Voir en ligne</span>
                      <FiExternalLink className="text-xs" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* 6. Quartier Formations, Langues & Centres d'intérêt */}
        <section id={educationDistrict.id} className="min-h-[120vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
          <article className="city-card w-full max-w-[28rem] p-6 sm:p-8 rounded-[20px] space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#ff6f7d]">
                Quartier 05
              </span>
              <h2 className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.05] tracking-[-0.02em] mt-1">
                {educationDistrict.title}
              </h2>
            </div>

            <div className="space-y-2.5">
              {educationDistrict.formations.map((f) => (
                <div
                  key={f.title}
                  className="flex justify-between gap-3 border-b border-white/10 pb-2 text-xs sm:text-sm"
                >
                  <div>
                    <strong className="block text-[#fff6ee]">{f.title}</strong>
                    <span className="text-[#fff6ee]/70">{f.place}</span>
                  </div>
                  <span className="text-[#ffb36b] font-mono text-xs shrink-0">{f.period}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#ff6f7d]">
                Langues
              </div>
              <ul className="flex flex-wrap gap-2">
                {educationDistrict.languages.map((lang) => (
                  <li key={lang} className="city-pill !border-[#ff6f7d] !text-xs">
                    {lang}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-[#ffb36b]">
                Centres d&apos;intérêt
              </div>
              <ul className="flex flex-wrap gap-2">
                {educationDistrict.interests.map((item) => (
                  <li key={item} className="city-pill !text-xs">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>

        {/* 7. Construisons la suite (Contact & CV) */}
        <section id={contactDistrict.id} className="min-h-[120vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
          <article className="city-card w-full max-w-[30rem] p-6 sm:p-8 rounded-[20px] space-y-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#ffd166]">
                Destination finale
              </span>
              <h2 className="text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.05] tracking-[-0.02em] mt-1 mb-2">
                {contactDistrict.title}
              </h2>
              <p className="text-sm text-[#fff6ee]/85 leading-relaxed">
                {contactDistrict.subtitle}
              </p>
            </div>

            <ContactFormCard />
          </article>
        </section>
      </main>
    </div>
  );
}
