import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiUser, FiFolder, FiTerminal, FiMail, FiArrowUp } from 'react-icons/fi';
import { smoothScrollToElement } from '../utils/smoothScroll';

export default function FloatingRightNav({ activeSection, onNavigate }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { id: 'home', label: 'Accueil', icon: <FiHome className="text-sm" /> },
    { id: 'about', label: 'À propos', icon: <FiUser className="text-sm" /> },
    { id: 'projects', label: 'Projets', icon: <FiFolder className="text-sm" /> },
    { id: 'playground', label: 'Laboratoire', icon: <FiTerminal className="text-sm" /> },
    { id: 'contact', label: 'Contact', icon: <FiMail className="text-sm" /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((scrollY / docHeight) * 100)) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      smoothScrollToElement(id);
    }
  };

  const scrollToTop = () => {
    if (onNavigate) {
      onNavigate('home');
    } else {
      smoothScrollToElement('home');
    }
  };

  return (
    <motion.aside
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Navigation rapide"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 sm:bottom-auto sm:left-auto sm:translate-x-0 sm:right-4 md:right-5 sm:top-1/2 sm:-translate-y-1/2 z-40 flex flex-row sm:flex-col items-center gap-1 sm:gap-1.5 bg-[#111726]/95 backdrop-blur-md border border-[#1f293d] rounded-full px-2 py-1.5 sm:p-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.55)] max-w-[calc(100vw-1rem)]"
    >
      {/* Subtle progress bar indicator (hidden on mobile horizontal pill, shown on sm+ vertical dock) */}
      <div className="hidden sm:block w-6 h-1 bg-[#0b0f19] rounded-full overflow-hidden my-0.5 border border-[#1f293d]">
        <motion.div
          className="h-full bg-[#38bdf8]"
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
        />
      </div>

      {navItems.map((item, idx) => {
        const isActive = activeSection === item.id;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + idx * 0.04, type: 'spring', stiffness: 320, damping: 22 }}
            className="relative group flex items-center"
          >
            {/* Hover Tooltip Label (Desktop & Tablet) */}
            <span className="pointer-events-none hidden md:flex items-center gap-1.5 absolute right-full mr-3 px-2.5 py-1 rounded-md bg-[#0b0f19] border border-[#38bdf8]/40 text-[#f8fafc] font-code text-[11px] font-semibold tracking-wider whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
              {item.label}
            </span>

            <motion.button
              onClick={() => handleNavClick(item.id)}
              whileHover={{ scale: 1.12, rotate: isActive ? 0 : 6 }}
              whileTap={{ scale: 0.88 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              aria-label={item.label}
              title={item.label}
              className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
                isActive
                  ? 'text-[#0b0f19]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-[#1e293b]/70'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="floatingRightNavPill"
                  className="absolute inset-0 bg-[#fef08a] rounded-full shadow-sticker -z-10"
                  transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                />
              )}
              <span className="relative z-10">{item.icon}</span>
            </motion.button>
          </motion.div>
        );
      })}

      {/* Quick Top Arrow inside dock */}
      <div className="w-px h-5 sm:w-5 sm:h-px bg-[#1f293d] mx-0.5 sm:mx-0 sm:my-0.5" />
      <div className="relative group flex items-center">
        <span className="pointer-events-none hidden md:flex items-center gap-1.5 absolute right-full mr-3 px-2.5 py-1 rounded-md bg-[#0b0f19] border border-[#38bdf8]/40 text-[#38bdf8] font-code text-[11px] font-semibold tracking-wider whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
          Haut de page
        </span>
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.12, y: -2 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          aria-label="Remonter en haut"
          title="Haut de page"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#38bdf8] hover:bg-[#38bdf8]/15 transition-colors cursor-pointer"
        >
          <FiArrowUp className="text-sm" />
        </motion.button>
      </div>
    </motion.aside>
  );
}
