import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import profile from '../assets/profile.png';
import { FaReact, FaJs, FaPython, FaGitAlt, FaVuejs, FaHiking } from 'react-icons/fa';
import { SiDjango, SiTailwindcss, SiDocker, SiPostgresql, SiMongodb, SiMysql, SiSqlite, SiFlutter, SiDart, SiDotnet, SiSupabase, SiGodotengine, SiRedis, SiExpo, SiJsonwebtokens } from 'react-icons/si';
import { FiUser, FiMapPin, FiBriefcase, FiAward, FiLayers, FiCode, FiDownload, FiCamera, FiPhone, FiTarget } from 'react-icons/fi';
import { IoGameControllerOutline, IoBasketballOutline } from 'react-icons/io5';

export default function RetroAbout() {
  const [activeTab, setActiveTab] = useState('presentation');

  const tabs = [
    { id: 'presentation', label: 'PRÉSENTATION', icon: <FiUser className="text-xs" />, color: 'bg-[#fef08a] text-[#713f12]' },
    { id: 'skills', label: 'COMPÉTENCES', icon: <FiCode className="text-xs" />, color: 'bg-[#bae6fd] text-[#075985]' },
    { id: 'experience', label: 'EXPÉRIENCES', icon: <FiBriefcase className="text-xs" />, color: 'bg-[#bbf7d0] text-[#14532d]' },
    { id: 'education', label: 'FORMATION', icon: <FiAward className="text-xs" />, color: 'bg-[#fbcfe8] text-[#831843]' },
  ];

  const skillCategories = [
    {
      title: 'Langages',
      items: [
        { name: 'Python', icon: <FaPython className="text-[#3776AB]" /> },
        { name: 'JavaScript', icon: <FaJs className="text-[#F7DF1E]" /> },
        { name: 'Dart', icon: <SiDart className="text-[#0175C2]" /> },
        { name: 'C#', icon: <FiCode className="text-[#9b4f96]" /> },
      ]
    },
    {
      title: 'Frameworks & Stacks',
      items: [
        { name: 'Django / DRF', icon: <SiDjango className="text-[#092E20] bg-white rounded p-0.5" /> },
        { name: 'React', icon: <FaReact className="text-[#61DBFB]" /> },
        { name: 'Vue.js / MEVN', icon: <FaVuejs className="text-[#42b883]" /> },
        { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#38bdf8]" /> },
        { name: 'ASP.NET Core', icon: <SiDotnet className="text-[#512BD4]" /> },
      ]
    },
    {
      title: 'Bases de données & Mobile',
      items: [
        { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#4169E1]" /> },
        { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" /> },
        { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
        { name: 'SQLite', icon: <SiSqlite className="text-[#38bdf8]" /> },
        { name: 'React Native (Expo)', icon: <SiExpo className="text-white" /> },
        { name: 'Flutter', icon: <SiFlutter className="text-[#02569B]" /> },
      ]
    },
    {
      title: 'DevOps, Architecture & Game Dev',
      items: [
        { name: 'Git / GitHub', icon: <FaGitAlt className="text-[#F05032]" /> },
        { name: 'Docker / Compose', icon: <SiDocker className="text-[#0db7ed]" /> },
        { name: 'Supabase', icon: <SiSupabase className="text-[#3ECF8E]" /> },
        { name: 'Celery & Redis', icon: <SiRedis className="text-[#DC382D]" /> },
        { name: 'UML & API REST / JWT', icon: <SiJsonwebtokens className="text-[#fbbf24]" /> },
        { name: 'Godot Engine', icon: <SiGodotengine className="text-[#478CBF]" /> },
      ]
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 md:py-24 max-w-6xl mx-auto px-4 relative overflow-x-clip">
      
      {/* Handwritten header tag on left with smooth entrance */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mb-4 sm:mb-6 flex items-center justify-between"
      >
        <span className="font-handwriting text-2xl sm:text-3xl md:text-4xl text-[#94a3b8] tracking-wider -rotate-2 inline-block">
          à propos de moi
        </span>
        <span className="font-code text-[11px] sm:text-xs text-[#38bdf8]/70 bg-[#111726] px-2.5 sm:px-3 py-1 rounded-md border border-[#1f293d] flex items-center gap-1.5 shadow-sm">
          <FiCode />
          <span>a-propos.md</span>
        </span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        
        {/* Left Column: Left Polaroid Photo */}
        <motion.div 
          initial={{ opacity: 0, y: 30, rotate: -6 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-3 flex justify-center order-2 lg:order-1 pt-2 sm:pt-4"
        >
          <motion.div 
            whileHover={{ scale: 1.07, rotate: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            className="polaroid-frame relative w-60 sm:w-64 md:w-72 lg:w-full max-w-[260px] -rotate-2 sm:-rotate-3 text-center cursor-pointer shadow-polaroid"
          >
            {/* Frosted Tape Top-Left & Bottom-Right */}
            <div className="scotch-tape scotch-tape-blue -top-3 -left-3 sm:-left-4 -rotate-45" />
            <div className="scotch-tape scotch-tape-blue -bottom-3 -right-3 sm:-right-4 -rotate-45" />

            <div className="w-full aspect-square bg-[#0b0f19] overflow-hidden rounded-sm mb-2.5 sm:mb-3">
              <img 
                src={profile} 
                alt="Fabio Rakotoharimanga" 
                className="w-full h-full object-cover object-top filter contrast-105" 
              />
            </div>
            <p className="font-handwriting text-base sm:text-lg text-slate-800 font-bold">
              Fabio R. — 2026
            </p>
            <p className="font-code text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-widest mb-3">
              Développeur Web
            </p>

            {/* Bouton Télécharger CV */}
            <motion.a
              href="/assets/CV.pdf?v=2"
              download="CV_Fabio_Rakotoharimanga.pdf"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 bg-[#0b0f19] hover:bg-[#1e293b] text-white rounded text-[10px] font-pixel tracking-wider uppercase transition-colors shadow-sm cursor-pointer"
            >
              <FiDownload className="text-[#38bdf8]" />
              <span>TÉLÉCHARGER CV</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Center Column: The Original Bio & Interactive Notebook Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col order-1 lg:order-2 w-full max-w-full"
        >
          
          {/* Tabs row with clean 2x2 mobile grid & inline desktop pills */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-3">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`justify-center sm:justify-start px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider transition-all duration-200 border flex items-center gap-1.5 cursor-pointer ${
                  activeTab === tab.id
                    ? `${tab.color} border-current shadow-sticker`
                    : 'bg-[#111726] text-[#94a3b8] border-[#1f293d] hover:bg-[#161f33]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Central Card */}
          <div className="relative bg-[#111726]/95 border-2 border-[#1f293d] rounded-xl p-4 sm:p-6 md:p-8 shadow-xl backdrop-blur-md max-w-full">
            
            {/* Boxed header */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="inline-block bg-[#0b0f19] border-2 border-[#f8fafc] text-[#f8fafc] px-3 sm:px-4 py-1 rounded-md font-pixel text-[11px] sm:text-xs tracking-wider mb-4 sm:mb-6 shadow-[2px_2px_0px_0px_#f8fafc] cursor-default lowercase"
            >
              {tabs.find((t) => t.id === activeTab)?.label || 'présentation'}
            </motion.div>

            <AnimatePresence mode="wait">
              {/* Tab 1: Profil & Objectif inspiré du CV */}
              {activeTab === 'presentation' && (
                <motion.div
                  key="presentation"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-3 sm:space-y-4"
                >
                  {/* Bloc Profil */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3.5 sm:p-4 rounded-lg bg-[#0b0f19]/75 border border-[#1f293d] space-y-2 shadow-sm"
                  >
                    <div className="flex items-center gap-2 font-code text-[11px] sm:text-xs text-[#38bdf8] uppercase tracking-wider font-bold">
                      <FiUser className="shrink-0" />
                      <span>// Profil</span>
                    </div>
                    <p className="font-sans text-sm sm:text-base leading-relaxed text-[#f1f5f9] font-medium">
                      Je m'appelle <strong className="text-white font-bold">Fabio Rakotoharimanga</strong>, étudiant en génie logiciel et développeur web. Passionné par la création d'interfaces modernes, je conçois des applications web et mobiles avec <strong className="text-[#38bdf8]">React</strong>, <strong className="text-[#38bdf8]">Flutter</strong> et <strong className="text-[#4ade80]">Django</strong>.
                    </p>
                  </motion.div>

                  {/* Bloc Objectif */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="p-3.5 sm:p-4 rounded-lg bg-[#0b0f19]/75 border border-[#1f293d] space-y-2 shadow-sm"
                  >
                    <div className="flex items-center gap-2 font-code text-[11px] sm:text-xs text-[#fef08a] uppercase tracking-wider font-bold">
                      <FiTarget className="shrink-0" />
                      <span>// Objectif</span>
                    </div>
                    <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed text-[#cbd5e1]">
                      Motivé et sérieux, je suis toujours prêt à apprendre, à relever de nouveaux défis et à améliorer mes compétences. Je souhaite mettre mes connaissances au service de projets concrets et approfondir mon expertise dans le domaine informatique, en privilégiant la performance, le travail d'équipe et la qualité du code.
                    </p>
                  </motion.div>

                  {/* Metrics with spring hover & responsive padding */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-[#1f293d] text-center">
                    <motion.div whileHover={{ y: -3, scale: 1.03 }} className="bg-[#0b0f19]/60 p-2 sm:p-3 rounded-lg border border-[#1e293b] shadow-sm">
                      <div className="font-pixel text-sm sm:text-lg text-[#38bdf8] font-bold">Licence 2</div>
                      <div className="text-[10px] sm:text-xs text-[#94a3b8] font-sans">Génie Logiciel</div>
                    </motion.div>
                    <motion.div whileHover={{ y: -3, scale: 1.03 }} className="bg-[#0b0f19]/60 p-2 sm:p-3 rounded-lg border border-[#1e293b] shadow-sm">
                      <div className="font-pixel text-sm sm:text-lg text-[#fbbf24] font-bold">Très Bien</div>
                      <div className="text-[10px] sm:text-xs text-[#94a3b8] font-sans">Mention L2 2026</div>
                    </motion.div>
                    <motion.div whileHover={{ y: -3, scale: 1.03 }} className="bg-[#0b0f19]/60 p-2 sm:p-3 rounded-lg border border-[#1e293b] shadow-sm">
                      <div className="font-pixel text-sm sm:text-lg text-[#4ade80] font-bold">Actif</div>
                      <div className="text-[10px] sm:text-xs text-[#94a3b8] font-sans">Disponible</div>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* Tab 2: Technical Skills from CV with REAL ICONS */}
              {activeTab === 'skills' && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-4 font-sans"
                >
                  {skillCategories.map((cat) => (
                    <div key={cat.title} className="space-y-2">
                      <p className="text-[10px] sm:text-xs text-[#38bdf8] uppercase tracking-wider font-code">
                        // {cat.title}
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {cat.items.map((skill, i) => (
                          <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.03 }}
                            whileHover={{ scale: 1.04, y: -2, borderColor: '#38bdf8' }}
                            className="p-2 sm:p-2.5 rounded-lg bg-[#0b0f19]/80 border border-[#1f293d] flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
                          >
                            <span className="text-base sm:text-lg shrink-0">{skill.icon}</span>
                            <span className="text-[11px] sm:text-xs font-bold text-white leading-tight break-words min-w-0">{skill.name}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Tab 3: Academic Experiences from CV */}
              {activeTab === 'experience' && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-3 sm:space-y-4 text-xs sm:text-sm font-sans"
                >
                  <motion.div whileHover={{ y: -2 }} className="p-3 sm:p-4 bg-[#0b0f19]/70 rounded-lg border border-[#1f293d] shadow-sm">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base">Projet de Soutenance — Mémoire de Licence 2</h4>
                        <p className="text-xs text-[#38bdf8]">Application de Financement Participatif Citoyen</p>
                      </div>
                      <span className="text-[10px] sm:text-xs text-[#bbf7d0] bg-[#14532d]/40 px-2 py-0.5 rounded-full border border-[#4ade80]/30 shrink-0">
                        2026 (Mention Très Bien)
                      </span>
                    </div>
                    <ul className="text-xs text-[#cbd5e1] space-y-1 list-disc pl-4 mt-2">
                      <li>Conception et développement d'une plateforme web et mobile de financement participatif</li>
                      <li>Backend : Django, tâches asynchrones avec Celery et Redis, API REST sécurisée (JWT)</li>
                      <li>Frontend web : React — Application mobile : Flutter</li>
                      <li>Base de données PostgreSQL, conteneurisation Docker & modélisation UML</li>
                    </ul>
                  </motion.div>

                  <motion.div whileHover={{ y: -2 }} className="p-3 sm:p-4 bg-[#0b0f19]/70 rounded-lg border border-[#1f293d] shadow-sm">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base">Participant au Hackathon</h4>
                        <p className="text-xs text-[#38bdf8]">Hackathon Interne de l'INSI (Éducation & IA)</p>
                      </div>
                      <span className="text-[10px] sm:text-xs text-[#94a3b8] bg-[#111726] px-2 py-0.5 rounded-full border border-[#1e293b] shrink-0">
                        Décembre 2025
                      </span>
                    </div>
                    <ul className="text-xs text-[#cbd5e1] space-y-1 list-disc pl-4 mt-2">
                      <li>Projet informatique autour de l'éducation et de l'intelligence artificielle</li>
                      <li>Collaboration en équipe, répartition des tâches et solution de vérification d'informations</li>
                      <li>Développement web avec React, Django et gestion des données sous MySQL</li>
                    </ul>
                  </motion.div>

                  <motion.div whileHover={{ y: -2 }} className="p-3 sm:p-4 bg-[#0b0f19]/70 rounded-lg border border-[#1f293d] shadow-sm">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base">Projets personnels — Sales Tracker</h4>
                        <p className="text-xs text-[#38bdf8]">Application web de gestion et de suivi des ventes</p>
                      </div>
                      <span className="text-[10px] sm:text-xs text-[#94a3b8] bg-[#111726] px-2 py-0.5 rounded-full border border-[#1e293b] shrink-0">
                        2025
                      </span>
                    </div>
                    <ul className="text-xs text-[#cbd5e1] space-y-1 list-disc pl-4 mt-2">
                      <li>Développement Backend avec Django REST Framework et authentification sécurisée JWT</li>
                      <li>Tableau de bord interactif pour le suivi des performances commerciales</li>
                      <li>Gestion complète des utilisateurs, des rôles et des données commerciales</li>
                    </ul>
                  </motion.div>
                </motion.div>
              )}

              {/* Tab 4: Education, Languages & Personal Details from CV */}
              {activeTab === 'education' && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-3 sm:space-y-4 text-xs sm:text-sm font-sans"
                >
                  {/* Education */}
                  <div className="space-y-2 sm:space-y-3">
                    <h5 className="text-[10px] sm:text-xs font-bold font-code text-[#fbbf24] uppercase tracking-wider">
                      // Formations
                    </h5>
                    <div className="flex justify-between gap-2 border-b border-[#1f293d] pb-2 text-xs">
                      <div>
                        <strong className="text-white block">Licence 2 — En cours</strong>
                        <span className="text-[#94a3b8]">Institut National Supérieur d'Informatique (INSI)</span>
                      </div>
                      <span className="text-[#94a3b8] shrink-0">2024 - 2026</span>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-[#1f293d] pb-2 text-xs">
                      <div>
                        <strong className="text-white block">Cours Anglais (Level 2)</strong>
                        <span className="text-[#94a3b8]">CNELA Antsahabe, Antananarivo</span>
                      </div>
                      <span className="text-[#94a3b8] shrink-0">2022 - 2023</span>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-[#1f293d] pb-2 text-xs">
                      <div>
                        <strong className="text-white block">Baccalauréat</strong>
                        <span className="text-[#94a3b8]">Antananarivo</span>
                      </div>
                      <span className="text-[#94a3b8] shrink-0">2022</span>
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="pt-1 space-y-2">
                    <h5 className="text-[10px] sm:text-xs font-bold font-code text-[#a7f3d0] uppercase tracking-wider">
                      // Langues
                    </h5>
                    <div>
                      <div className="flex justify-between text-xs mb-1 text-[#cbd5e1]">
                        <span>Malagasy</span>
                        <span className="text-[#94a3b8]">Langue maternelle</span>
                      </div>
                      <div className="w-full bg-[#1e293b] rounded-full h-1.5 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          className="bg-[#4ade80] h-full rounded-full" 
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1 text-[#cbd5e1]">
                        <span>Français</span>
                        <span className="text-[#94a3b8]">Courant</span>
                      </div>
                      <div className="w-full bg-[#1e293b] rounded-full h-1.5 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '90%' }}
                          transition={{ duration: 0.8, delay: 0.08, ease: 'easeOut' }}
                          className="bg-[#38bdf8] h-full rounded-full" 
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1 text-[#cbd5e1]">
                        <span>Anglais</span>
                        <span className="text-[#94a3b8]">Débutant</span>
                      </div>
                      <div className="w-full bg-[#1e293b] rounded-full h-1.5 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '40%' }}
                          transition={{ duration: 0.8, delay: 0.16, ease: 'easeOut' }}
                          className="bg-[#fbbf24] h-full rounded-full" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#94a3b8]">
                    <div className="flex items-center gap-1.5 bg-[#0b0f19] p-2 rounded">
                      <FiMapPin className="text-[#38bdf8] shrink-0" /> 247AA Ankadikely Ilafy
                    </div>
                    <div className="flex items-center gap-1.5 bg-[#0b0f19] p-2 rounded">
                      <FiPhone className="text-[#38bdf8] shrink-0" /> 034 16 678 69
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Badges 2 par 2 avec icônes réelles */}
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#1f293d] grid grid-cols-2 gap-2 sm:gap-2.5">
              <motion.span whileHover={{ scale: 1.04, y: -2 }} className="wavy-badge !px-2.5 sm:!px-4 !py-1.5 !gap-1.5 sm:!gap-2 justify-center text-center bg-[#fef08a] text-[#713f12] text-[9.5px] sm:text-xs shadow-sticker cursor-pointer">
                <FaReact className="text-xs sm:text-sm shrink-0" />
                <span className="leading-tight">Front-End React / Vue</span>
              </motion.span>
              <motion.span whileHover={{ scale: 1.04, y: -2 }} className="wavy-badge !px-2.5 sm:!px-4 !py-1.5 !gap-1.5 sm:!gap-2 justify-center text-center bg-[#a7f3d0] text-[#064e3b] text-[9.5px] sm:text-xs shadow-sticker cursor-pointer">
                <SiDjango className="text-xs sm:text-sm shrink-0" />
                <span className="leading-tight">Back-End Django / DRF</span>
              </motion.span>
              <motion.span whileHover={{ scale: 1.04, y: -2 }} className="wavy-badge !px-2.5 sm:!px-4 !py-1.5 !gap-1.5 sm:!gap-2 justify-center text-center bg-[#fbcfe8] text-[#831843] text-[9.5px] sm:text-xs shadow-sticker cursor-pointer">
                <SiFlutter className="text-xs sm:text-sm shrink-0" />
                <span className="leading-tight">Mobile Flutter & Expo</span>
              </motion.span>
              <motion.span whileHover={{ scale: 1.04, y: -2 }} className="wavy-badge !px-2.5 sm:!px-4 !py-1.5 !gap-1.5 sm:!gap-2 justify-center text-center bg-[#bae6fd] text-[#075985] text-[9.5px] sm:text-xs shadow-sticker cursor-pointer">
                <SiDocker className="text-xs sm:text-sm shrink-0" />
                <span className="leading-tight">Docker & PostgreSQL</span>
              </motion.span>
            </div>

          </div>
        </motion.div>

        {/* Right Column: Right Polaroid with smooth 3D tilt */}
        <motion.div 
          initial={{ opacity: 0, y: 30, rotate: 6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 4 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-3 flex flex-col items-center gap-4 sm:gap-6 order-3 pt-2 sm:pt-6 w-full max-w-full"
        >
          <motion.div 
            whileHover={{ scale: 1.07, rotate: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            className="polaroid-frame relative w-60 sm:w-64 md:w-72 lg:w-full max-w-[260px] rotate-2 sm:rotate-4 text-center cursor-pointer shadow-polaroid"
          >
            {/* Frosted Tape Top */}
            <div className="scotch-tape scotch-tape-yellow -top-3 left-1/2 -translate-x-1/2 rotate-3" />

            <div className="w-full aspect-[4/3] bg-[#0f172a] overflow-hidden rounded-sm mb-2.5 sm:mb-3 flex items-center justify-center relative p-2.5 sm:p-3">
              <div className="w-full h-full bg-[#080c14] border border-[#1e293b] rounded p-2 text-left font-code text-[9px] sm:text-[10px] text-[#38bdf8] flex flex-col justify-between">
                <div>
                  <div className="text-[#475569]">// environnement dév</div>
                  <div className="text-[#a7f3d0]">$ npm run dev</div>
                  <div className="text-white mt-0.5 sm:mt-1">Serveur actif 5174</div>
                </div>
                <div className="flex items-center justify-between text-[#94a3b8] text-[8px] sm:text-[9px] border-t border-[#1e293b] pt-1">
                  <span className="flex items-center gap-1">
                    <FiLayers /> React 18
                  </span>
                  <span className="flex items-center gap-1 text-[#4ade80]">
                    <FiCode /> Django 5
                  </span>
                </div>
              </div>
            </div>
            <p className="font-handwriting text-base sm:text-lg text-slate-800 font-bold">
              Espace de travail
            </p>
            <p className="font-code text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-widest">
              Antananarivo, MG
            </p>
          </motion.div>

          {/* Interests Card with hover micro-animations */}
          <motion.div 
            whileHover={{ y: -3 }}
            className="w-60 sm:w-64 md:w-72 lg:w-full max-w-[260px] bg-[#111726] border border-[#1f293d] rounded-xl p-3 sm:p-4 text-left shadow-lg"
          >
            <span className="text-[11px] sm:text-xs font-bold text-[#94a3b8] font-code block mb-2 sm:mb-3">
              // Centres d'intérêt
            </span>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-medium text-white">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} className="flex items-center gap-1.5 bg-[#0b0f19] px-2 sm:px-2.5 py-1.5 rounded border border-[#1e293b] cursor-pointer" title="Photographie & montage vidéo">
                <FiCamera className="text-[#fbbf24] shrink-0" /> <span className="truncate">Photo & Vidéo</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} className="flex items-center gap-1.5 bg-[#0b0f19] px-2 sm:px-2.5 py-1.5 rounded border border-[#1e293b] cursor-pointer">
                <IoGameControllerOutline className="text-[#38bdf8] shrink-0" /> <span className="truncate">Jeux vidéo</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} className="flex items-center gap-1.5 bg-[#0b0f19] px-2 sm:px-2.5 py-1.5 rounded border border-[#1e293b] cursor-pointer">
                <IoBasketballOutline className="text-[#f97316] shrink-0" /> <span className="truncate">Basketball</span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} className="flex items-center gap-1.5 bg-[#0b0f19] px-2 sm:px-2.5 py-1.5 rounded border border-[#1e293b] cursor-pointer">
                <FaHiking className="text-[#4ade80] shrink-0" /> <span className="truncate">Randonnée</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Decorative separator */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl mx-auto mt-14 sm:mt-20 pt-4 border-b border-dashed border-[#1e293b]/80 relative text-center"
      >
        <span className="px-3 sm:px-4 bg-[#0b0f19] text-[#64748b] text-[10px] sm:text-[11px] font-code">
          &lt;section id="projets" /&gt;
        </span>
      </motion.div>

    </section>
  );
}
