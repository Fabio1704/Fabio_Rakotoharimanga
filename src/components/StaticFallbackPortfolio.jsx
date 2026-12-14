import React from 'react';
import { FiExternalLink, FiDownload, FiShield, FiLayers, FiUserCheck, FiSliders } from 'react-icons/fi';
import { CHAPTERS, CONTACT_INFO } from '../data/portfolioChapters';
import ContactFormCard from './ContactFormCard';

function StaticMonolithEmblem() {
  return (
    <svg
      viewBox="0 0 260 260"
      className="w-48 h-48 sm:w-64 sm:h-64 shrink-0"
      aria-label="Sculpture prismatique géométrique"
    >
      <defs>
        <linearGradient id="prismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
          <stop offset="50%" stopColor="#10b981" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <circle cx="130" cy="130" r="106" fill="none" stroke="#1e293b" strokeWidth="1" strokeDasharray="4 6" />
      <ellipse cx="130" cy="130" rx="92" ry="38" transform="rotate(-24 130 130)" fill="none" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.5" />
      <ellipse cx="130" cy="130" rx="92" ry="38" transform="rotate(28 130 130)" fill="none" stroke="#10b981" strokeOpacity="0.5" strokeWidth="1.5" />
      <polygon
        points="130,36 202,92 178,196 82,196 58,92"
        fill="url(#prismGrad)"
        stroke="#38bdf8"
        strokeWidth="1.5"
      />
      <polygon points="130,68 172,130 130,192 88,130" fill="#060911" fillOpacity="0.7" stroke="#10b981" strokeWidth="1.5" />
      <circle cx="130" cy="130" r="10" fill="#38bdf8" />
    </svg>
  );
}

export default function StaticFallbackPortfolio() {
  const ch1 = CHAPTERS[0];
  const ch2 = CHAPTERS[1];
  const ch3 = CHAPTERS[2];
  const ch4 = CHAPTERS[3];
  const ch5 = CHAPTERS[4];

  return (
    <div className="min-h-screen bg-[#060911] atelier-grid text-[#f8fafc] pt-20 pb-20 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-20 sm:space-y-28">
        {/* Hero */}
        <section className="flex flex-col md:flex-row items-center justify-between gap-10 pt-6">
          <div className="space-y-5 max-w-xl">
            <p className="font-code text-xs tracking-widest text-[#38bdf8] uppercase">{ch1.kicker}</p>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.02]">
              {ch1.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">{ch1.subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#static-contact"
                className="px-5 py-2.5 rounded-lg bg-white text-[#060911] font-code text-xs font-semibold uppercase tracking-wider hover:bg-slate-200 transition-colors"
              >
                Prendre contact
              </a>
              <a
                href={CONTACT_INFO.cvUrl}
                download={CONTACT_INFO.cvFilename}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/20 text-white font-code text-xs uppercase tracking-wider hover:bg-white/5 transition-colors"
              >
                <FiDownload />
                <span>Télécharger CV</span>
              </a>
            </div>
          </div>
          <StaticMonolithEmblem />
        </section>

        {/* Architecture */}
        <section className="space-y-6">
          <div>
            <p className="font-code text-xs tracking-widest text-[#818cf8] uppercase">{ch2.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">{ch2.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ch2.layers.map((layer) => (
              <div
                key={layer.label}
                className="p-5 rounded-2xl bg-[#0d1424]/90 border border-white/10 space-y-2"
              >
                <span className="font-code text-xs font-semibold uppercase" style={{ color: layer.color }}>
                  // {layer.label}
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">{layer.stack}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cap Budget Madagascar */}
        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0a1c18] to-[#0b1220] border border-[#10b981]/30 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-code text-xs tracking-widest text-[#34d399] uppercase">{ch3.kicker}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">{ch3.title}</h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl">{ch3.subtitle}</p>
            </div>
            <a
              href={ch3.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#10b981] text-[#060911] font-code text-xs font-bold uppercase tracking-wider hover:bg-[#34d399] transition-colors shrink-0 self-start"
            >
              <span>Visiter en ligne</span>
              <FiExternalLink />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ch3.specs.map((spec, idx) => {
              const icons = [<FiSliders />, <FiUserCheck />, <FiLayers />, <FiShield />];
              return (
                <div key={spec.title} className="p-4 rounded-xl bg-black/25 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 font-code text-xs text-[#34d399] font-semibold uppercase">
                    {icons[idx]}
                    <span>{spec.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{spec.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Production Duo */}
        <section className="space-y-6">
          <div>
            <p className="font-code text-xs tracking-widest text-[#f59e0b] uppercase">{ch4.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">{ch4.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ch4.projects.map((p) => (
              <div
                key={p.name}
                className="p-6 rounded-2xl bg-[#0d1424]/90 border border-white/10 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="font-code text-[11px] uppercase tracking-wider" style={{ color: p.accent }}>
                    {p.code}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">{p.name}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{p.summary}</p>
                </div>
                <div className="space-y-3 pt-3 border-t border-white/10">
                  <p className="font-code text-xs text-slate-400">{p.stack}</p>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-code text-xs text-[#818cf8] hover:underline"
                    >
                      <span>Ouvrir le projet</span>
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="static-contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-code text-xs tracking-widest text-[#38bdf8] uppercase">{ch5.kicker}</p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold">{ch5.title}</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{ch5.subtitle}</p>
          </div>
          <div className="lg:col-span-7">
            <ContactFormCard />
          </div>
        </section>
      </div>
    </div>
  );
}
