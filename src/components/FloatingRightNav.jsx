import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiUser, FiFolder, FiTerminal, FiMail, FiArrowUp } from 'react-icons/fi';
import { smoothScrollToElement } from '../utils/smoothScroll';

export default function FloatingRightNav({ activeSection, onNavigate }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { id: 'home', label: 'Accueil', icon: <FiHome className="text-sm sm:text-base" /> },
    { id: 'about', label: 'À propos', icon: <FiUser className="text-sm sm:text-base" /> },
    { id: 'projects', label: 'Projets', icon: <FiFolder className="text-sm sm:text-base" /> },
    { id: 'playground', label: 'Laboratoire', icon: <FiTerminal className="text-sm sm:text-base" /> },
    { id: 'contact', label: 'Contact', icon: <FiMail className="text-sm sm:text-base" /> },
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
    <div className="fixed bottom-3 inset-x-0 sm:bottom-auto sm:inset-x-auto sm:right-4 md:right-5 sm:inset-y-0 z-40 flex justify-center sm:items-center px-3 sm:px-0 pointer-events-none">
      <motion.aside
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Navigation rapide"
        className="pointer-events-auto relative overflow-visible flex flex-row sm:flex-col items-center gap-1 sm:gap-1.5 bg-[#0b0f19]/65 backdrop-blur-xl border border-[#38bdf8]/25 rounded-full px-2.5 py-1.5 sm:p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
      >
        {/* Reading progress indicator (top border strip on mobile, top bar inside vertical dock on sm+) */}
        <div className="absolute -top-px left-5 right-5 h-[2px] sm:static sm:w-6 sm:h-1 sm:my-0.5 bg-[#1e293b]/70 rounded-full overflow-hidden pointer-events-none">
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
              transition={{ delay: 0.22 + idx * 0.04, type: 'spring', stiffness: 320, damping: 22 }}
              className="relative group flex items-center justify-center"
            >
              {/* Hover Tooltip Label on the left for vertical dock (Tablet & Desktop md+) */}
              <span className="pointer-events-none hidden md:flex items-center gap-1.5 absolute right-full mr-3 px-2.5 py-1 rounded-md bg-[#0b0f19]/90 backdrop-blur-md border border-[#38bdf8]/40 text-[#f8fafc] font-code text-[11px] font-semibold tracking-wider whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                {item.label}
              </span>

              <motion.button
                onClick={() => handleNavClick(item.id)}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.88 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                aria-label={item.label}
                title={item.label}
                className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#0b0f19]'
                    : 'text-[#cbd5e1] hover:text-white hover:bg-white/10'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="floatingNavPill"
                    className="absolute inset-0 bg-[#fef08a] rounded-full shadow-sticker -z-10"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{item.icon}</span>
              </motion.button>
            </motion.div>
          );
        })}

        {/* Divider + Top Arrow */}
        <div className="w-px h-5 sm:w-5 sm:h-px bg-white/15 mx-0.5 sm:mx-0 sm:my-0.5" />
        <div className="relative group flex items-center justify-center">
          <span className="pointer-events-none hidden md:flex items-center gap-1.5 absolute right-full mr-3 px-2.5 py-1 rounded-md bg-[#0b0f19]/90 backdrop-blur-md border border-[#38bdf8]/40 text-[#38bdf8] font-code text-[11px] font-semibold tracking-wider whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-lg">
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
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#38bdf8] hover:bg-[#38bdf8]/20 transition-colors cursor-pointer"
          >
            <FiArrowUp className="text-sm sm:text-base" />
          </motion.button>
        </div>
      </motion.aside>
    </div>
  );
}
