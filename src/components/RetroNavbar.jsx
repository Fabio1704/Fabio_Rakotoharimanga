import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaTwitter } from 'react-icons/fa';
import { FiHome, FiUser, FiFolder, FiTerminal, FiMail, FiMenu, FiX } from 'react-icons/fi';

export default function RetroNavbar({ activeSection, onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'ACCUEIL', icon: <FiHome className="text-xs" /> },
    { id: 'about', label: 'À PROPOS', icon: <FiUser className="text-xs" /> },
    { id: 'projects', label: 'PROJETS', icon: <FiFolder className="text-xs" /> },
    { id: 'playground', label: 'LABORATOIRE', icon: <FiTerminal className="text-xs" /> },
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <motion.header 
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0f19]/90 border-b border-[#1f293d]/80 lg:pl-14 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between">
        
        {/* Left: Brand/Logo + Desktop Window Dots + Tabs */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-5">
          {/* Mobile & Tablet Brand Tag */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-1.5 md:hidden font-pixel text-xs sm:text-sm tracking-wider text-white hover:opacity-80 transition-opacity"
          >
            <span>FABIO</span>
            <span className="text-[#38bdf8]">.dev</span>
          </button>

          {/* Retro IDE Window Lights (Desktop) */}
          <div className="hidden sm:flex items-center gap-1.5 pr-2 border-r border-[#1e293b]">
            <motion.span whileHover={{ scale: 1.25 }} className="w-3 h-3 rounded-full bg-[#ef4444] border border-[#dc2626]/60 shadow-sm cursor-pointer" />
            <motion.span whileHover={{ scale: 1.25 }} className="w-3 h-3 rounded-full bg-[#f59e0b] border border-[#d97706]/60 shadow-sm cursor-pointer" />
            <motion.span whileHover={{ scale: 1.25 }} className="w-3 h-3 rounded-full bg-[#10b981] border border-[#059669]/60 shadow-sm cursor-pointer" />
          </div>

          {/* Desktop Nav Tabs with fluid sliding pill */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#111726]/80 p-1 rounded-full border border-[#1f293d] relative">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 lg:px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase transition-colors duration-200 flex items-center gap-1.5 z-10 ${
                    isActive ? 'text-[#0f172a]' : 'text-[#94a3b8] hover:text-[#f8fafc]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-[#fef08a] rounded-full shadow-sticker -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Social Icons + Contact Pill */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Social Icons (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center gap-1.5">
            <motion.a
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-full bg-[#0077b5] text-white flex items-center justify-center text-xs shadow-sm hover:shadow-sticker transition-shadow"
              title="LinkedIn"
            >
              <FaLinkedinIn />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-full bg-[#24292e] border border-[#334155] text-white flex items-center justify-center text-xs shadow-sm hover:shadow-sticker transition-shadow"
              title="GitHub"
            >
              <FaGithub />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 rounded-full bg-[#1da1f2] text-white flex items-center justify-center text-xs shadow-sm hover:shadow-sticker transition-shadow"
              title="Twitter"
            >
              <FaTwitter />
            </motion.a>
          </div>

          {/* Contact Pill Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavClick('contact')}
            className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold tracking-wider transition-all duration-200 flex items-center gap-1.5 border ${
              activeSection === 'contact'
                ? 'bg-[#38bdf8] text-[#0f172a] border-[#38bdf8] shadow-sticker'
                : 'bg-[#161f33] text-[#f8fafc] border-[#334155] hover:bg-[#1e293b] hover:border-[#38bdf8]/60'
            }`}
          >
            <FiMail className="text-xs" />
            <span>CONTACT</span>
          </motion.button>

          {/* Mobile hamburger button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu de navigation"
            className="md:hidden w-8 h-8 rounded-lg bg-[#111726] border border-[#1f293d] text-[#94a3b8] hover:text-white flex items-center justify-center"
          >
            {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer Menu with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-[#0d1322] border-b border-[#1f293d] px-4 py-3 flex flex-col gap-2 overflow-hidden shadow-2xl"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold tracking-wider flex items-center gap-2.5 transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#fef08a] text-[#0f172a]'
                    : 'text-[#94a3b8] hover:bg-[#161f33]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}

            {/* Mobile Drawer Social Links */}
            <div className="pt-3 mt-1 border-t border-[#1f293d] flex items-center justify-between">
              <span className="text-[11px] font-code text-[#64748b]">Réseaux :</span>
              <div className="flex items-center gap-2">
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#0077b5] text-white flex items-center justify-center text-xs">
                  <FaLinkedinIn />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#24292e] border border-[#334155] text-white flex items-center justify-center text-xs">
                  <FaGithub />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#1da1f2] text-white flex items-center justify-center text-xs">
                  <FaTwitter />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
