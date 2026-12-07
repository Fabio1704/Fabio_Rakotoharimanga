import React from 'react';
import { motion } from 'framer-motion';
import profile from '../assets/profile.png';
import { FiArrowUpRight, FiArrowDownLeft, FiSend, FiTerminal, FiCheckCircle, FiDownload } from 'react-icons/fi';

export default function RetroHero({ onContactClick }) {
  return (
    <section id="home" className="relative pt-8 pb-14 sm:pt-14 sm:pb-24 md:pt-20 md:pb-28 max-w-5xl mx-auto px-4 flex flex-col items-center text-center overflow-x-clip">
      
      {/* Decorative Coding Tag with smooth slide-in */}
      <motion.div 
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
        className="mb-5 md:mb-0 md:absolute md:top-4 md:left-6 inline-flex items-center gap-2 font-code text-[10px] sm:text-xs text-[#38bdf8]/80 bg-[#111726]/80 px-3 py-1 rounded-full border border-[#1f293d]"
      >
        <FiTerminal className="text-[#38bdf8] shrink-0" />
        <span className="hidden sm:inline">const developpeur = new Developpeur('Fabio');</span>
        <span className="sm:hidden">const dev = 'Fabio R.';</span>
      </motion.div>

      {/* "mon nom est" Handwritten Header */}
      <motion.div 
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-3 sm:mb-4 relative"
      >
        <span className="font-handwriting text-xl sm:text-2xl md:text-3xl text-[#94a3b8] tracking-wide inline-block relative">
          mon nom est
          <svg className="absolute -bottom-1 left-0 w-full h-2 text-[#fbbf24]" viewBox="0 0 100 12" fill="none" preserveAspectRatio="none">
            <motion.path 
              d="M2 7C25 2 75 12 98 6" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeInOut' }}
            />
          </svg>
        </span>
      </motion.div>

      {/* Main Pixel Name Box & Stickers with non-overlapping mobile responsive positioning */}
      <div className="relative my-6 sm:my-8 select-none max-w-full flex flex-col items-center">
        <div className="relative inline-block min-w-[235px] sm:min-w-0">
        
          {/* Floating Tag: Top-Left (Mint) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: -6,
              y: [0, -5, 0]
            }}
            transition={{ 
              y: { repeat: Infinity, duration: 4.2, ease: "easeInOut" },
              opacity: { duration: 0.4, delay: 0.2 },
              scale: { type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }
            }}
            whileHover={{ scale: 1.12, rotate: -2, y: -8 }}
            className="absolute -top-3.5 left-0 sm:-top-7 sm:-left-10 z-20 bg-[#a7f3d0] text-[#064e3b] px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-xs font-bold tracking-wider shadow-sticker border border-[#6ee7b7] cursor-pointer whitespace-nowrap"
          >
            PROJETS RÉALISÉS
          </motion.div>

          {/* Floating Tag: Top-Right (Soft Yellow) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 6 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              rotate: 5,
              y: [0, 5, 0]
            }}
            transition={{ 
              y: { repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.5 },
              opacity: { duration: 0.4, delay: 0.25 },
              scale: { type: 'spring', stiffness: 300, damping: 20, delay: 0.25 }
            }}
            whileHover={{ scale: 1.12, rotate: 2, y: -4 }}
            className="absolute -top-3.5 right-0 sm:-top-7 sm:-right-10 z-20 bg-[#fef08a] text-[#713f12] px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-xs font-bold tracking-wider shadow-sticker border border-[#fde047] cursor-pointer whitespace-nowrap"
          >
            SOUCI DU DÉTAIL
          </motion.div>

          {/* Floating Avatar Left Bubble (Hidden on small mobile, visible sm+) */}
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            whileHover={{ scale: 1.15 }}
            className="hidden md:block absolute -left-20 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full overflow-hidden border-2 border-[#fbbf24] shadow-polaroid cursor-pointer"
          >
            <img src={profile} alt="Fabio" className="w-full h-full object-cover object-top" />
          </motion.div>

          {/* Floating Avatar Right Bubble (Hidden on small mobile, visible md+) */}
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.3 }}
            whileHover={{ scale: 1.15 }}
            className="hidden md:block absolute -right-20 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full overflow-hidden border-2 border-[#38bdf8] shadow-polaroid cursor-pointer"
          >
            <img src={profile} alt="Fabio" className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-300" />
          </motion.div>

          {/* Central Framed Box with Pixel Name */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
            whileHover={{ y: -4 }}
            className="relative bg-[#111726]/90 border-2 border-[#f8fafc] px-8 sm:px-14 md:px-16 py-6 sm:py-8 rounded-lg shadow-[4px_4px_0px_0px_#f8fafc] sm:shadow-[6px_6px_0px_0px_#f8fafc] backdrop-blur-sm transition-all duration-300 cursor-default max-w-full"
          >
            {/* Scotch tape on top edge */}
            <div className="scotch-tape scotch-tape-yellow -top-3 left-1/2 -translate-x-1/2 rotate-1" />

            <h1 className="font-pixel text-4xl sm:text-5xl md:text-7xl tracking-wider text-[#f8fafc] font-black drop-shadow-md">
              FABIO
            </h1>
          </motion.div>

          {/* Floating Tag: Bottom-Left (Orange with Arrow) */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              y: [0, -4, 0]
            }}
            transition={{ 
              y: { repeat: Infinity, duration: 4.4, ease: "easeInOut", delay: 0.2 },
              opacity: { duration: 0.4, delay: 0.35 },
              x: { type: 'spring', stiffness: 300, damping: 22, delay: 0.35 }
            }}
            whileHover={{ scale: 1.1, y: -6 }}
            className="absolute -bottom-3.5 left-0 sm:-bottom-6 sm:-left-10 z-20 flex items-center gap-1 bg-[#fed7aa] text-[#7c2d12] px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-xs font-bold tracking-wider shadow-sticker border border-[#fdba74] cursor-pointer whitespace-nowrap"
          >
            <span>Développeur Web</span>
            <FiArrowUpRight className="text-xs sm:text-sm" />
          </motion.div>

          {/* Floating Tag: Bottom-Right */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              y: [0, 4, 0]
            }}
            transition={{ 
              y: { repeat: Infinity, duration: 4.6, ease: "easeInOut", delay: 0.7 },
              opacity: { duration: 0.4, delay: 0.45 },
              x: { type: 'spring', stiffness: 300, damping: 22, delay: 0.45 }
            }}
            whileHover={{ scale: 1.1, y: -4 }}
            className="absolute -bottom-3.5 right-0 sm:-bottom-6 sm:-right-10 z-20 flex items-center gap-1 bg-[#a7f3d0] text-[#064e3b] px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-xs font-bold tracking-wider shadow-sticker border border-[#6ee7b7] cursor-pointer whitespace-nowrap"
          >
            <FiArrowDownLeft className="text-xs sm:text-sm rotate-90" />
            <span>Antananarivo, MG</span>
          </motion.div>
        </div>

        {/* Availability Pill in clean flow below box (never overlaps corner stickers on mobile) */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 300, damping: 22 }}
          whileHover={{ scale: 1.05, y: -2 }}
          className="mt-7 sm:mt-10 bg-[#0f172a] text-[#38bdf8] px-3 py-1 rounded-full text-[9.5px] sm:text-[11px] font-code font-bold tracking-wider border border-[#38bdf8]/40 shadow-sm inline-flex items-center gap-1.5 cursor-pointer max-w-[92vw]"
        >
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#38bdf8] animate-ping shrink-0" />
          <FiCheckCircle className="text-[#38bdf8] shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">DISPONIBLE POUR DE NOUVEAUX PROJETS</span>
          <span className="sm:hidden whitespace-nowrap">DISPONIBLE POUR MISSIONS</span>
        </motion.div>
      </div>

      {/* Catchy Headline with responsive typography */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 sm:mt-6 max-w-2xl px-1 sm:px-2"
      >
        <p className="text-lg sm:text-3xl md:text-4xl font-extrabold text-[#f8fafc] leading-snug tracking-tight">
          Je conçois des applications web modernes<br className="hidden sm:inline" /> axées sur la performance et l'expérience utilisateur.
        </p>
      </motion.div>

      {/* Buttons: Me Contacter & Télécharger CV */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 300, damping: 20 }}
        className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none"
      >
        <motion.button
          onClick={onContactClick}
          whileHover={{ 
            scale: 1.06, 
            y: -2,
            boxShadow: "6px 6px 0px 0px #f8fafc"
          }}
          whileTap={{ scale: 0.96, y: 2 }}
          className="group relative w-full sm:w-auto justify-center px-5 sm:px-6 py-3 bg-[#111726] hover:bg-[#1e293b] text-[#f8fafc] border-2 border-[#f8fafc] rounded-md font-pixel text-[11px] sm:text-xs tracking-widest uppercase transition-all duration-200 shadow-[4px_4px_0px_0px_#f8fafc] flex items-center gap-2 cursor-pointer"
        >
          <span className="w-2 h-2 bg-[#38bdf8] inline-block group-hover:scale-125 transition-transform" />
          <span>ME CONTACTER</span>
          <FiSend className="text-sm group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <motion.a
          href="/assets/CV_Fabio_Rakotoharimanga.pdf?v=3"
          download="CV_Fabio_Rakotoharimanga.pdf"
          whileHover={{ 
            scale: 1.06, 
            y: -2,
            boxShadow: "6px 6px 0px 0px #38bdf8"
          }}
          whileTap={{ scale: 0.96, y: 2 }}
          className="group relative w-full sm:w-auto justify-center px-5 sm:px-6 py-3 bg-[#0b0f19] hover:bg-[#111726] text-[#38bdf8] border-2 border-[#38bdf8] rounded-md font-pixel text-[11px] sm:text-xs tracking-widest uppercase transition-all duration-200 shadow-[4px_4px_0px_0px_#38bdf8] flex items-center gap-2 cursor-pointer"
        >
          <FiDownload className="text-sm group-hover:translate-y-0.5 transition-transform" />
          <span>TÉLÉCHARGER MON CV</span>
        </motion.a>
      </motion.div>

      {/* Subtle Section Divider */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl mt-14 sm:mt-24 pt-4 border-b border-dashed border-[#1e293b]/80 relative"
      >
        <div className="absolute left-1/2 -top-3 -translate-x-1/2 px-3 sm:px-4 bg-[#0b0f19] text-[#64748b] text-[10px] sm:text-[11px] font-code whitespace-nowrap">
          &lt;section id="a-propos" /&gt;
        </div>
      </motion.div>

    </section>
  );
}
