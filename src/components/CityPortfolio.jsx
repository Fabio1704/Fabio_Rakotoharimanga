import React, { useState, useRef, useCallback, Suspense, lazy } from 'react';
import { FiDownload, FiExternalLink, FiChevronDown, FiEyeOff, FiLayers, FiGlobe, FiCamera } from 'react-icons/fi';
import { IoGameControllerOutline, IoBasketballOutline } from 'react-icons/io5';
import profileImg from '../assets/profile.png';
import { CV_PROFILE, CITY_DISTRICTS } from '../data/cvCityData';
import { SkillIcon } from '../data/skillIcons';
import ContactFormCard from './ContactFormCard';

const CityScene = lazy(() => import('./CityScene'));

function TwilightSkylineBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 260"
      preserveAspectRatio="none"
      className="fixed bottom-0 left-0 right-0 w-full h-44 sm:h-60 opacity-35 pointer-events-none z-0"
    >
      <path
        fill="#191230"
        d="M0,260 L0,185 L42,185 L42,140 L92,140 L92,198 L128,198 L128,110 L178,110 L178,175 L224,175 L224,84 L284,84 L284,190 L330,190 L330,132 L392,132 L392,195 L438,195 L438,68 L496,68 L496,170 L548,170 L548,120 L608,120 L608,192 L660,192 L660,96 L726,96 L726,184 L778,184 L778,58 L842,58 L842,175 L896,175 L896,130 L956,130 L956,195 L1012,195 L1012,92 L1076,92 L1076,178 L1132,178 L1132,118 L1196,118 L1196,186 L1254,186 L1254,76 L1320,76 L1320,174 L1378,174 L1378,142 L1440,142 L1440,260 Z"
      />
    </svg>
  );
}

export default function CityPortfolio() {
  const barRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [show3D, setShow3D] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true
  );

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
      el.scrollIntoView({ behavior: 'smooth', block: show3D ? 'center' : 'start' });
    }
  };

  const driverPrompts = [
    { text: 'Avancez pour voir mes compétences !', next: 'web' },
    { text: 'Quartier Web : React, Django, Hono — continuez !', next: 'mobile' },
    { text: 'Quartier Mobile & Jeu : Flutter, Expo, Godot !', next: 'data' },
    { text: 'Données, Docker & Cloudflare D1 — on continue !', next: 'projects' },
    { text: 'Découvrez mes réalisations concrètes !', next: 'education' },
    { text: 'Mon parcours à l’INSI & mes langues !', next: 'contact' },
    { text: 'Arrivée ! Écrivons votre prochain projet.', next: 'intro' },
  ];
  const currentPrompt = driverPrompts[activeIdx] || driverPrompts[0];

  const intro = CITY_DISTRICTS[0];
  const webDistrict = CITY_DISTRICTS[1];
  const mobileDistrict = CITY_DISTRICTS[2];
  const dataDistrict = CITY_DISTRICTS[3];
  const projectsDistrict = CITY_DISTRICTS[4];
  const educationDistrict = CITY_DISTRICTS[5];
  const contactDistrict = CITY_DISTRICTS[6];

  return (
    <div className="relative min-h-screen w-full text-[#fff6ee]">
      {/* Top Scroll Progress Bar (3D flyover mode) */}
      {show3D && (
        <div
          ref={barRef}
          id="bar"
          className="fixed left-0 w-full h-1 bg-[#ffb36b] origin-left z-30 pointer-events-none"
          style={{ top: 'env(safe-area-inset-top, 0px)', transform: 'scaleX(0)' }}
        />
      )}

      {/* Minimal Floating Top Header */}
      <header className="fixed top-3 left-0 right-0 z-30 px-4 sm:px-8 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => scrollToDistrict('intro')}
          className="pointer-events-auto city-card pl-1.5 pr-3.5 py-1 rounded-full flex items-center gap-2.5 text-xs font-semibold tracking-wide cursor-pointer"
        >
          <img
            src={profileImg}
            alt={CV_PROFILE.fullName}
            className="w-6 h-6 rounded-full object-cover object-top border border-[#ffb36b]"
          />
          <span>{CV_PROFILE.fullName}</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setShow3D((v) => !v);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            className="city-card px-3 py-1.5 rounded-full text-xs text-[#fff6ee]/90 hover:text-[#ffb36b] flex items-center gap-1.5 transition-colors cursor-pointer"
            title={show3D ? 'Afficher la mise en page sans 3D' : 'Afficher la ville 3D'}
          >
            {show3D ? <FiEyeOff className="text-xs" /> : <FiLayers className="text-xs" />}
            <span>{show3D ? 'Sans 3D' : 'Ville 3D'}</span>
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

      {/* Desktop Right District Navigation Dots (3D mode) */}
      {show3D && (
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
      )}

      {/* Floating Avatar Guide Speech Bubble (Desktop bottom-right, Mobile top-left below header) */}
      {show3D && (
        <div className="fixed top-14 left-4 md:top-auto md:left-auto md:bottom-5 md:right-5 z-20 pointer-events-none max-w-[calc(100vw-2rem)] sm:max-w-xs">
          <button
            type="button"
            onClick={() => scrollToDistrict(currentPrompt.next)}
            title="Cliquer pour avancer au quartier suivant"
            className="pointer-events-auto city-card rounded-2xl px-3 py-2 flex items-center gap-2.5 text-left hover:border-[#ffb36b] transition-all shadow-xl cursor-pointer group"
          >
            <div className="relative shrink-0">
              <img
                src={profileImg}
                alt="Fabio au volant"
                className="w-9 h-9 rounded-full object-cover object-top border-2 border-[#ffb36b]"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#56d6a0] border border-[#201836]" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-[#ffb36b]">
                Fabio · En route →
              </span>
              <span className="block text-xs text-[#fff6ee] font-medium leading-snug group-hover:text-[#ffb36b] transition-colors">
                {currentPrompt.text}
              </span>
            </div>
          </button>
        </div>
      )}

      {/* MODE 3D: Fixed 3D Twilight City + 7 Scrollytelling Sections */}
      {show3D ? (
        <>
          <Suspense fallback={null}>
            <CityScene profileUrl={profileImg} onProgress={handleProgress} onWebGLError={handleWebGLError} />
          </Suspense>

          <main className="relative z-10">
            {/* 1. Intro with Portrait Photo */}
            <section id={intro.id} className="min-h-[115vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
              <article className="city-card w-full max-w-[29rem] p-6 sm:p-8 rounded-[20px] space-y-4">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <img
                      src={profileImg}
                      alt={CV_PROFILE.fullName}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border-2 border-[#ffb36b] shadow-lg"
                    />
                    <span
                      title="Disponible"
                      className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#56d6a0] border-2 border-[#201836]"
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-mono uppercase tracking-widest text-[#ffb36b]">
                      {CV_PROFILE.role}
                    </span>
                    <div className="text-base sm:text-lg font-bold text-[#fff6ee]">
                      {CV_PROFILE.fullName}
                    </div>
                    <span className="text-xs text-[#fff6ee]/65">Antananarivo, Madagascar</span>
                  </div>
                </div>

                <h1 className="text-[clamp(28px,4vw,46px)] font-bold leading-[1.05] tracking-[-0.02em]">
                  {CV_PROFILE.headline}
                </h1>
                <p className="text-[15px] sm:text-[16px] text-[#fff6ee]/90 leading-relaxed">
                  {CV_PROFILE.bio}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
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
                    <li key={s} className="city-pill inline-flex items-center gap-1.5">
                      <SkillIcon name={s} className="text-sm shrink-0" />
                      <span>{s}</span>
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
                    <li key={s} className="city-pill !border-[#4fa8ff] inline-flex items-center gap-1.5">
                      <SkillIcon name={s} className="text-sm shrink-0" />
                      <span>{s}</span>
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
                    <li key={s} className="city-pill !border-[#56d6a0] inline-flex items-center gap-1.5">
                      <SkillIcon name={s} className="text-sm shrink-0" />
                      <span>{s}</span>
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
                      <li key={lang} className="city-pill !border-[#ff6f7d] !text-xs inline-flex items-center gap-1.5">
                        <FiGlobe className="text-[#ff6f7d] text-xs shrink-0" />
                        <span>{lang}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#ffb36b]">
                    Centres d&apos;intérêt
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {educationDistrict.interests.map((item, idx) => {
                      const interestIcons = [
                        <FiCamera className="text-[#fde047] text-xs shrink-0" />,
                        <IoGameControllerOutline className="text-[#4fa8ff] text-xs shrink-0" />,
                        <IoBasketballOutline className="text-[#ffb36b] text-xs shrink-0" />,
                      ];
                      return (
                        <li key={item} className="city-pill !text-xs inline-flex items-center gap-1.5">
                          {interestIcons[idx]}
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            </section>

            {/* 7. Construisons la suite (Contact & CV) */}
            <section id={contactDistrict.id} className="min-h-[120vh] flex items-end md:items-center px-[5%] sm:px-[6%] pb-[6vh] md:pb-0">
              <article className="city-card w-full max-w-[30rem] p-6 sm:p-8 rounded-[20px] space-y-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={profileImg}
                    alt={CV_PROFILE.fullName}
                    className="w-12 h-12 rounded-full object-cover object-top border-2 border-[#ffd166] shrink-0"
                  />
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-[#ffd166]">
                      Destination finale
                    </span>
                    <h2 className="text-[clamp(24px,3.2vw,36px)] font-bold leading-[1.05] tracking-[-0.02em]">
                      {contactDistrict.title}
                    </h2>
                  </div>
                </div>
                <p className="text-sm text-[#fff6ee]/85 leading-relaxed">
                  {contactDistrict.subtitle}
                </p>

                <ContactFormCard />
              </article>
            </section>
          </main>
        </>
      ) : (
        /* MODE SANS 3D : Mise en page structurée, centrée, sans espaces vides */
        <>
          <TwilightSkylineBackdrop />
          <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-20 sm:pt-24 pb-16 space-y-12 sm:space-y-16">
            {/* Hero 2 colonnes avec Grande Photo Portrait */}
            <section
              id={intro.id}
              className="city-card rounded-[24px] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              <div className="md:col-span-7 space-y-4 order-2 md:order-1">
                <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#ffb36b]">
                  {CV_PROFILE.role} · Antananarivo
                </span>
                <h1 className="text-[clamp(30px,4.2vw,48px)] font-bold leading-[1.05] tracking-[-0.02em]">
                  {CV_PROFILE.headline}
                </h1>
                <p className="text-sm sm:text-base text-[#fff6ee]/90 leading-relaxed">
                  {CV_PROFILE.bio}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToDistrict(contactDistrict.id)}
                    className="px-5 py-2.5 rounded-full bg-[#ffb36b] hover:bg-[#ffc68f] text-[#201836] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    Me contacter
                  </button>
                  <a
                    href={CV_PROFILE.cvUrl}
                    download={CV_PROFILE.cvFilename}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#ffb36b] text-[#ffb36b] hover:bg-[#ffb36b]/15 font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <FiDownload className="text-xs" />
                    <span>Télécharger CV</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-5 flex justify-center order-1 md:order-2">
                <div className="relative w-52 sm:w-64 aspect-square rounded-[24px] overflow-hidden border-2 border-[#ffb36b]/70 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <img
                    src={profileImg}
                    alt={CV_PROFILE.fullName}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#161028]/95 via-[#161028]/70 to-transparent">
                    <div className="text-sm font-bold text-[#fff6ee]">{CV_PROFILE.fullName}</div>
                    <div className="text-[11px] font-mono text-[#56d6a0] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#56d6a0]" />
                      Disponible pour projets
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Compétences : Grille 3 colonnes */}
            <section id={webDistrict.id} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                Compétences Techniques
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[webDistrict, mobileDistrict, dataDistrict].map((d) => (
                  <article key={d.id} className="city-card rounded-[20px] p-6 space-y-3 flex flex-col">
                    <span className="text-xs font-mono uppercase tracking-widest" style={{ color: d.hue }}>
                      {d.label}
                    </span>
                    <h3 className="text-xl font-bold">{d.title}</h3>
                    <p className="text-xs sm:text-sm text-[#fff6ee]/80 leading-relaxed">
                      {d.description}
                    </p>
                    <ul className="flex flex-wrap gap-1.5 pt-2">
                      {d.skills.map((s) => (
                        <li
                          key={s}
                          className="city-pill !text-xs !px-2.5 !py-1 inline-flex items-center gap-1.5"
                          style={{ borderColor: d.hue }}
                        >
                          <SkillIcon name={s} className="text-xs shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Projets & Expériences : Grille 2 colonnes */}
            <section id={projectsDistrict.id} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                {projectsDistrict.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {projectsDistrict.projects.map((p) => (
                  <article
                    key={p.name}
                    className="city-card rounded-[20px] p-6 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-[#fff6ee]">{p.name}</h3>
                        <span className="text-xs font-mono text-[#ffb36b]">{p.badge}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#fff6ee]/85 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      {p.tech && <p className="text-[11px] font-mono text-[#c78bff]">{p.tech}</p>}
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ffb36b] hover:underline"
                        >
                          <span>Voir en ligne</span>
                          <FiExternalLink className="text-xs" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Formations, Langues & Contact : Grille équilibrée */}
            <section id={educationDistrict.id} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <article className="lg:col-span-5 city-card rounded-[20px] p-6 space-y-5">
                <h2 className="text-2xl font-bold tracking-[-0.02em]">
                  {educationDistrict.title}
                </h2>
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
                      <li key={lang} className="city-pill !border-[#ff6f7d] !text-xs inline-flex items-center gap-1.5">
                        <FiGlobe className="text-[#ff6f7d] text-xs shrink-0" />
                        <span>{lang}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#ffb36b]">
                    Centres d&apos;intérêt
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {educationDistrict.interests.map((item, idx) => {
                      const interestIcons = [
                        <FiCamera className="text-[#fde047] text-xs shrink-0" />,
                        <IoGameControllerOutline className="text-[#4fa8ff] text-xs shrink-0" />,
                        <IoBasketballOutline className="text-[#ffb36b] text-xs shrink-0" />,
                      ];
                      return (
                        <li key={item} className="city-pill !text-xs inline-flex items-center gap-1.5">
                          {interestIcons[idx]}
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>

              <article id={contactDistrict.id} className="lg:col-span-7 city-card rounded-[20px] p-6 space-y-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#ffd166]">
                    Contact direct
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] mt-1">
                    {contactDistrict.title}
                  </h2>
                  <p className="text-sm text-[#fff6ee]/85 mt-1">{contactDistrict.subtitle}</p>
                </div>
                <ContactFormCard />
              </article>
            </section>
          </main>
        </>
      )}
    </div>
  );
}
