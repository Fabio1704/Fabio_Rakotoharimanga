import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiEye, FiX } from 'react-icons/fi';

const salesTrackerImg = '/assets/sales-tracker-screenshot.PNG';

export default function RetroProjects() {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  const projects = [
    {
      id: 'financement-participatif',
      tabLabel: '• PROJET 01',
      tabColor: 'bg-[#38bdf8] text-[#0b0f19]',
      cardBg: 'bg-[#111726]',
      cardBorder: 'border-[#1e293b]',
      textColor: 'text-white',
      date: '• 2026 — SOUTENANCE L2',
      title: 'Financement Participatif Citoyen',
      subtitle: 'Plateforme web et mobile de financement participatif développée dans le cadre du mémoire de Licence 2 (Mention Très Bien).',
      tags: ['REACT', 'FLUTTER', 'DJANGO', 'CELERY / REDIS', 'POSTGRESQL', 'DOCKER'],
      link: '#',
      image: null,
      caseStudy: {
        title: 'FINANCEMENT PARTICIPATIF',
        date: '2026 — MENTION TRÈS BIEN',
        subtitle: 'Conception et développement complet d’une plateforme web et mobile de financement participatif citoyen.',
        role: 'Concepteur & Développeur Full-Stack',
        timeline: 'Mémoire Licence 2',
        team: 'Soutenance devant jury',
        year: '2026',
        badge1: 'WEB & MOBILE',
        badge2: 'FINTECH CITOYENNE',
        results: [
          { value: 'Très Bien', label: 'Mention obtenue devant jury', bg: 'bg-[#bbf7d0] text-[#166534]' },
          { value: 'Web + Mobile', label: 'Frontend React & App Flutter', bg: 'bg-[#bae6fd] text-[#0369a1]' },
          { value: 'Async + JWT', label: 'Celery, Redis, Docker & PostgreSQL', bg: 'bg-[#fef08a] text-[#854d0e]' },
        ],
        details: "Architecture complète avec modélisation UML. Backend propulsé par Django avec tâches asynchrones et file d'attente gérées par Celery et Redis, API REST sécurisée par JWT, base de données PostgreSQL et conteneurisation via Docker. Interfaces client web en React et application mobile avec Flutter."
      }
    },
    {
      id: 'sales-tracker',
      tabLabel: '• PROJET 02',
      tabColor: 'bg-[#fef08a] text-[#713f12]',
      cardBg: 'bg-[#fef08a]',
      cardBorder: 'border-[#fde047]',
      textColor: 'text-[#0f172a]',
      date: '• 2025 — PROJET PERSONNEL',
      title: 'Sales Tracker',
      subtitle: 'Application web de gestion et de suivi des ventes avec tableau de bord des performances commerciales et authentification JWT.',
      tags: ['REACT', 'DJANGO REST', 'JWT', 'TABLEAU DE BORD'],
      link: 'https://sales-tracker-pro-v3.vercel.app/',
      image: salesTrackerImg,
      caseStudy: {
        title: 'SALES TRACKER',
        date: '2025',
        subtitle: 'Application web complète dédiée à la gestion et au suivi des performances commerciales.',
        role: 'Développeur Full-Stack',
        timeline: 'Projet Personnel',
        team: 'Projet Solo',
        year: '2025',
        badge1: 'GESTION VENTES',
        badge2: 'ANALYTICS',
        results: [
          { value: 'DRF + JWT', label: 'Backend Django REST sécurisé', bg: 'bg-[#bae6fd] text-[#0369a1]' },
          { value: 'RBAC', label: 'Gestion des utilisateurs et rôles', bg: 'bg-[#fef08a] text-[#854d0e]' },
          { value: 'Temps réel', label: 'Tableau de bord des performances', bg: 'bg-[#bbf7d0] text-[#166534]' },
        ],
        details: "Conception et développement d'une application de gestion des ventes : Backend structuré avec Django REST Framework, création d'un tableau de bord pour le suivi des performances commerciales, mise en place d'une authentification sécurisée avec JWT, et gestion fine des utilisateurs, des rôles et des données."
      }
    },
    {
      id: 'hackathon-insi',
      tabLabel: '• PROJET 03',
      tabColor: 'bg-[#a7f3d0] text-[#064e3b]',
      cardBg: 'bg-[#0f172a]',
      cardBorder: 'border-[#1e293b]',
      textColor: 'text-white',
      date: '• DÉCEMBRE 2025',
      title: 'Hackathon INSI — Éducation & IA',
      subtitle: 'Solution web collaborative autour de l’éducation, de l’intelligence artificielle et de la vérification d’informations.',
      tags: ['REACT', 'DJANGO', 'MYSQL', 'IA & ÉDUCATION'],
      link: '#',
      image: null,
      caseStudy: {
        title: 'HACKATHON INSI',
        date: 'DÉCEMBRE 2025',
        subtitle: 'Développement en équipe d’une solution web dédiée à l’éducation et à la vérification des informations par l’IA.',
        role: 'Développeur Full-Stack (Équipe)',
        timeline: 'Hackathon Interne INSI',
        team: 'Travail collaboratif',
        year: '2025',
        badge1: 'ÉDUCATION & IA',
        badge2: 'HACKATHON',
        results: [
          { value: 'React + Django', label: 'Architecture web full-stack', bg: 'bg-[#bae6fd] text-[#0369a1]' },
          { value: 'MySQL', label: 'Base de données relationnelle', bg: 'bg-[#fef08a] text-[#854d0e]' },
          { value: 'Vérification', label: 'Fiabilité des informations IA', bg: 'bg-[#bbf7d0] text-[#166534]' },
        ],
        details: "Participation au Hackathon interne de l'INSI : collaboration en équipe et répartition efficace des tâches, développement d'une solution web avec React et Django, utilisation de MySQL pour la gestion des données et contribution à la conception d'un module de vérification des informations."
      }
    }
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-24 max-w-6xl mx-auto px-4 relative overflow-x-clip">
      
      {/* Header section with smooth entrance */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12"
      >
        <div>
          <span className="font-handwriting text-lg sm:text-xl text-[#94a3b8] -rotate-1 inline-block">
            sélection de travaux
          </span>
          <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-[#f8fafc] font-black tracking-wide mt-1">
            PROJETS RÉALISÉS
          </h2>
        </div>
        <div className="mt-2 sm:mt-0 font-code text-[11px] sm:text-xs text-[#38bdf8]/70">
          // 03 études de cas sélectionnées
        </div>
      </motion.div>

      {/* Projects Grid / Staggered Cards with smooth hover lifts */}
      <div className="space-y-8 sm:space-y-12">
        {projects.map((p, idx) => (
          <motion.div 
            key={p.id} 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            
            {/* Angular Polygon Folder Tab with hover pull */}
            <div className="flex items-center">
              <motion.div 
                whileHover={{ y: -3 }}
                className={`folder-tab-angular px-4 sm:px-6 py-1.5 sm:py-2 rounded-t-lg font-pixel text-[10px] sm:text-xs tracking-wider uppercase font-bold shadow-md cursor-pointer transition-transform ${p.tabColor}`}
              >
                {p.tabLabel}
              </motion.div>
            </div>

            {/* Folder Card Body */}
            <motion.div 
              whileHover={{ y: -4, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={`relative rounded-b-xl sm:rounded-b-2xl rounded-tr-xl sm:rounded-tr-2xl p-4 sm:p-6 md:p-8 border-2 shadow-2xl backdrop-blur-sm transition-colors ${p.cardBg} ${p.cardBorder} ${p.textColor}`}
            >
              {/* Scotch Tape on top-right of folder card */}
              <div className="scotch-tape scotch-tape-blue -top-3 right-4 sm:right-8 rotate-3" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                
                {/* Info Column */}
                <div className="lg:col-span-6 space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-code text-[11px] sm:text-xs font-semibold opacity-75">
                      {p.date}
                    </span>
                  </div>

                  <h3 className="font-pixel text-xl sm:text-2xl md:text-3xl font-black tracking-wide">
                    {p.title}
                  </h3>

                  <p className="text-xs sm:text-sm md:text-base opacity-90 leading-relaxed font-sans">
                    {p.subtitle}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                    {p.tags.map((t) => (
                      <span 
                        key={t}
                        className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/20 text-[10px] sm:text-xs font-code font-bold tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons with fluid hover and press states */}
                  <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-2.5 sm:gap-4">
                    {p.link && p.link !== '#' && (
                      <motion.a
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded bg-black text-white hover:bg-neutral-800 text-[11px] sm:text-xs font-code font-bold tracking-wider uppercase shadow-md transition-colors cursor-pointer w-full sm:w-auto"
                      >
                        <span>VOIR LE PROJET</span>
                        <FiExternalLink />
                      </motion.a>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCaseStudy(p)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded border border-current hover:bg-black/10 text-[11px] sm:text-xs font-code font-bold tracking-wider uppercase transition-colors cursor-pointer w-full sm:w-auto"
                    >
                      <FiEye />
                      <span>ÉTUDE DE CAS</span>
                    </motion.button>
                  </div>
                </div>

                {/* Preview Thumbnail / Mockup Column with 3D tilt */}
                <div className="lg:col-span-6 flex justify-center w-full">
                  <motion.div 
                    whileHover={{ scale: 1.03, rotate: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="relative w-full max-w-sm sm:max-w-md cursor-pointer"
                  >
                    {/* Scotch tape on preview corner */}
                    <div className="scotch-tape scotch-tape-yellow -top-3 left-4 -rotate-12 z-20" />
                    <div className="scotch-tape scotch-tape-blue -bottom-3 right-4 rotate-6 z-20" />

                    <div className="polaroid-frame !p-2 sm:!p-3 rounded-lg overflow-hidden border border-black/10 shadow-polaroid w-full">
                      {p.image ? (
                        <img 
                          src={p.image} 
                          alt={p.title} 
                          className="w-full h-44 sm:h-56 md:h-64 object-cover object-top rounded filter contrast-105"
                        />
                      ) : (
                        <div className="w-full h-44 sm:h-56 md:h-64 bg-[#080d1a] text-[#38bdf8] p-3 sm:p-4 rounded flex flex-col justify-between font-code text-xs">
                          <div className="flex items-center justify-between border-b border-[#1f293d] pb-2">
                            <span className="text-[#a7f3d0]">● active.app</span>
                            <span className="text-[#64748b]">v2.4</span>
                          </div>
                          <div className="text-center py-4 sm:py-6 text-slate-300">
                            <div className="font-pixel text-sm sm:text-base text-[#fef08a] mb-1 sm:mb-2">{p.title}</div>
                            <div className="text-[10px] sm:text-[11px] text-[#94a3b8]">{p.subtitle}</div>
                          </div>
                          <div className="flex justify-between text-[9px] sm:text-[10px] text-[#64748b] border-t border-[#1f293d] pt-2">
                            <span>Prêt à explorer</span>
                            <span className="text-[#38bdf8]">Cliquez "ÉTUDE DE CAS" ↗</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>

              </div>

            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Case Study Modal with responsive padding & sizing */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-[#0f172a] border-2 border-[#38bdf8]/40 rounded-xl sm:rounded-2xl p-4 sm:p-8 md:p-10 shadow-2xl text-white my-4 sm:my-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Close button with hover spin */}
              <motion.button
                whileHover={{ scale: 1.15, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedCaseStudy(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full bg-[#1e293b] hover:bg-[#334155] text-white transition-colors cursor-pointer"
                title="Fermer"
              >
                <FiX size={18} />
              </motion.button>

              {/* Case study header */}
              <div className="space-y-3 sm:space-y-4 pr-8 sm:pr-0">
                <span className="font-code text-[11px] sm:text-xs text-[#38bdf8] font-bold">
                  {selectedCaseStudy.caseStudy.date}
                </span>

                <h2 className="font-pixel text-2xl sm:text-4xl md:text-5xl font-black tracking-wide text-white">
                  {selectedCaseStudy.caseStudy.title}
                </h2>

                <p className="text-xs sm:text-base md:text-lg text-[#94a3b8] max-w-2xl font-sans leading-relaxed">
                  {selectedCaseStudy.caseStudy.subtitle}
                </p>

                {/* Badges */}
                <div className="flex gap-2 pt-1 sm:pt-2">
                  <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 bg-[#bae6fd] text-[#0369a1] rounded font-code font-bold text-[10px] sm:text-xs uppercase">
                    {selectedCaseStudy.caseStudy.badge1}
                  </span>
                  <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 bg-[#fed7aa] text-[#9a3412] rounded font-code font-bold text-[10px] sm:text-xs uppercase">
                    {selectedCaseStudy.caseStudy.badge2}
                  </span>
                </div>
              </div>

              {/* Metadata sticky notes grid in French */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 my-6 sm:my-8">
                <motion.div whileHover={{ y: -2 }} className="p-2.5 sm:p-3 bg-[#c7d2fe] text-[#312e81] rounded-lg shadow-sm">
                  <span className="block text-[9px] sm:text-[10px] font-bold tracking-wider uppercase opacity-75">RÔLE</span>
                  <strong className="text-[11px] sm:text-xs md:text-sm font-semibold">{selectedCaseStudy.caseStudy.role}</strong>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} className="p-2.5 sm:p-3 bg-[#fef08a] text-[#713f12] rounded-lg shadow-sm">
                  <span className="block text-[9px] sm:text-[10px] font-bold tracking-wider uppercase opacity-75">DURÉE</span>
                  <strong className="text-[11px] sm:text-xs md:text-sm font-semibold">{selectedCaseStudy.caseStudy.timeline}</strong>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} className="p-2.5 sm:p-3 bg-[#bbf7d0] text-[#14532d] rounded-lg shadow-sm">
                  <span className="block text-[9px] sm:text-[10px] font-bold tracking-wider uppercase opacity-75">ÉQUIPE</span>
                  <strong className="text-[11px] sm:text-xs md:text-sm font-semibold">{selectedCaseStudy.caseStudy.team}</strong>
                </motion.div>
                <motion.div whileHover={{ y: -2 }} className="p-2.5 sm:p-3 bg-[#fbcfe8] text-[#831843] rounded-lg shadow-sm">
                  <span className="block text-[9px] sm:text-[10px] font-bold tracking-wider uppercase opacity-75">ANNÉE</span>
                  <strong className="text-[11px] sm:text-xs md:text-sm font-semibold">{selectedCaseStudy.caseStudy.year}</strong>
                </motion.div>
              </div>

              {/* The results section */}
              <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4 border-t border-[#1e293b]">
                <span className="font-handwriting text-xl sm:text-2xl text-[#fef08a]">
                  Résultats & Impact
                </span>
                <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed max-w-3xl font-sans">
                  {selectedCaseStudy.caseStudy.details}
                </p>

                {/* Result metric cards with hover bounce */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 pt-2 sm:pt-4">
                  {selectedCaseStudy.caseStudy.results.map((res, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.04, y: -2 }}
                      className={`p-3 sm:p-4 rounded-xl shadow-sticker ${res.bg}`}
                    >
                      <div className="font-pixel text-xl sm:text-3xl font-black mb-0.5 sm:mb-1">
                        {res.value}
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold leading-snug font-sans">
                        {res.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Action buttons in modal */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#1e293b] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCaseStudy(null)}
                  className="w-full sm:w-auto px-4 py-2 rounded bg-[#1e293b] text-white text-[11px] sm:text-xs font-code font-bold hover:bg-[#334155] cursor-pointer text-center"
                >
                  FERMER
                </motion.button>
                {selectedCaseStudy.link && selectedCaseStudy.link !== '#' && (
                  <motion.a
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href={selectedCaseStudy.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#38bdf8] text-[#0b0f19] font-bold text-[11px] sm:text-xs tracking-wider uppercase hover:bg-[#7dd3fc] transition-colors shadow-lg"
                  >
                    <span>VOIR EN LIGNE</span>
                    <FiExternalLink />
                  </motion.a>
                )}
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative separator */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl mx-auto mt-14 sm:mt-20 pt-4 border-b border-dashed border-[#1e293b]/80 relative text-center"
      >
        <span className="px-3 sm:px-4 bg-[#0b0f19] text-[#64748b] text-[10px] sm:text-[11px] font-code">
          &lt;section id="laboratoire" /&gt;
        </span>
      </motion.div>

    </section>
  );
}
