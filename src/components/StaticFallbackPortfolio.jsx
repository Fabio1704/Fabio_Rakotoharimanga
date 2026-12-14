import React from 'react';
import { FiExternalLink, FiDownload, FiShield, FiLayers, FiUserCheck, FiSliders } from 'react-icons/fi';
import { CHAPTERS, CONTACT_INFO } from '../data/portfolioChapters';
import ContactFormCard from './ContactFormCard';

function StaticArchitecturalEmblem() {
  return (
    <svg
      viewBox="0 0 260 260"
      className="w-48 h-48 sm:w-64 sm:h-64 shrink-0"
      aria-label="Sculpture architecturale géométrique"
    >
      <circle cx="130" cy="130" r="108" fill="none" stroke="#d5e0ff" strokeOpacity="0.14" strokeWidth="1" />
      <circle cx="130" cy="130" r="78" fill="none" stroke="#d5e0ff" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 5" />
      <line x1="14" y1="130" x2="246" y2="130" stroke="#d5e0ff" strokeOpacity="0.12" strokeWidth="1" />
      <line x1="130" y1="14" x2="130" y2="246" stroke="#d5e0ff" strokeOpacity="0.12" strokeWidth="1" />
      <ellipse cx="130" cy="130" rx="92" ry="36" transform="rotate(-24 130 130)" fill="none" stroke="#d5e0ff" strokeOpacity="0.35" strokeWidth="1.2" />
      <ellipse cx="130" cy="130" rx="92" ry="36" transform="rotate(28 130 130)" fill="none" stroke="#93c5fd" strokeOpacity="0.3" strokeWidth="1.2" />
      <polygon
        points="130,36 202,92 178,196 82,196 58,92"
        fill="#052261"
        fillOpacity="0.35"
        stroke="#d5e0ff"
        strokeWidth="1.2"
      />
      <polygon points="130,68 172,130 130,192 88,130" fill="#020a19" fillOpacity="0.8" stroke="#d5e0ff" strokeWidth="1" />
      <rect x="125" y="125" width="10" height="10" fill="#d5e0ff" />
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
    <div className="min-h-screen bg-[#020a19] hub-blueprint-grid text-[#d5e0ff] pt-24 pb-20 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-20 sm:space-y-24">
        {/* Hero */}
        <section className="flex flex-col md:flex-row items-center justify-between gap-10 pb-12 border-b border-[#d5e0ff]/15">
          <div className="space-y-5 max-w-xl">
            <p className="font-code text-[11px] tracking-[0.2em] text-[#d5e0ff]/65 uppercase">{ch1.kicker}</p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[0.95]">
              {ch1.title}
            </h1>
            <p className="text-base sm:text-lg text-[#d5e0ff]/75 leading-relaxed font-light">{ch1.subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#static-contact"
                className="hub-solid-light px-5 py-2.5 font-code text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Prendre contact
              </a>
              <a
                href={CONTACT_INFO.cvUrl}
                download={CONTACT_INFO.cvFilename}
                className="hub-solid-dark inline-flex items-center gap-2 px-5 py-2.5 font-code text-xs uppercase tracking-[0.16em]"
              >
                <FiDownload />
                <span>Télécharger CV</span>
              </a>
            </div>
          </div>
          <StaticArchitecturalEmblem />
        </section>

        {/* Architecture */}
        <section className="space-y-6">
          <div>
            <p className="font-code text-[11px] tracking-[0.2em] text-[#d5e0ff]/60 uppercase">{ch2.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] mt-2">{ch2.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#d5e0ff]/15 divide-y md:divide-y-0 md:divide-x divide-[#d5e0ff]/15 hub-glass">
            {ch2.layers.map((layer) => (
              <div key={layer.label} className="p-5 space-y-2">
                <span className="font-code text-[10px] tracking-[0.16em] text-[#d5e0ff]/60 uppercase">
                  {layer.label}
                </span>
                <p className="text-sm text-[#d5e0ff] leading-relaxed">{layer.stack}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cap Budget Madagascar */}
        <section className="p-6 sm:p-8 border border-[#d5e0ff]/20 hub-glass space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d5e0ff]/15">
            <div className="space-y-2">
              <p className="font-code text-[11px] tracking-[0.18em] text-[#d5e0ff]/65 uppercase">{ch3.kicker}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#d5e0ff]">{ch3.title}</h2>
              <p className="text-sm sm:text-base text-[#d5e0ff]/75 max-w-2xl font-light">{ch3.subtitle}</p>
            </div>
            <a
              href={ch3.url}
              target="_blank"
              rel="noreferrer"
              className="hub-solid-light inline-flex items-center gap-2 px-4 py-2.5 font-code text-xs font-semibold uppercase tracking-[0.16em] shrink-0 self-start"
            >
              <span>Visiter en ligne</span>
              <FiExternalLink />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#d5e0ff]/15 gap-px bg-[#d5e0ff]/15">
            {ch3.specs.map((spec, idx) => {
              const icons = [<FiSliders />, <FiUserCheck />, <FiLayers />, <FiShield />];
              return (
                <div key={spec.title} className="p-4 bg-[#020a19]/90 space-y-1.5">
                  <div className="flex items-center gap-2 font-code text-[11px] tracking-[0.16em] text-[#d5e0ff] uppercase">
                    {icons[idx]}
                    <span>{spec.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#d5e0ff]/75 leading-relaxed font-light">{spec.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Production Duo */}
        <section className="space-y-6">
          <div>
            <p className="font-code text-[11px] tracking-[0.2em] text-[#d5e0ff]/60 uppercase">{ch4.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] mt-2">{ch4.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#d5e0ff]/15 divide-y md:divide-y-0 md:divide-x divide-[#d5e0ff]/15 hub-glass">
            {ch4.projects.map((p) => (
              <div key={p.name} className="p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="font-code text-[10px] tracking-[0.16em] text-[#d5e0ff]/60 uppercase">
                    {p.code}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#d5e0ff]">{p.name}</h3>
                  <p className="text-sm text-[#d5e0ff]/75 leading-relaxed font-light">{p.summary}</p>
                </div>
                <div className="space-y-3 pt-3 border-t border-[#d5e0ff]/15">
                  <p className="font-code text-xs text-[#d5e0ff]/55">{p.stack}</p>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-code text-xs uppercase tracking-[0.14em] text-[#d5e0ff] hover:underline"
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
        <section id="static-contact" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6 border-t border-[#d5e0ff]/15">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-code text-[11px] tracking-[0.2em] text-[#d5e0ff]/60 uppercase">{ch5.kicker}</p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">{ch5.title}</h2>
            <p className="text-sm sm:text-base text-[#d5e0ff]/75 leading-relaxed font-light">{ch5.subtitle}</p>
          </div>
          <div className="lg:col-span-7">
            <ContactFormCard />
          </div>
        </section>
      </div>
    </div>
  );
}
