import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import FloatingRightNav from './components/FloatingRightNav';
import CodingBackground from './components/CodingBackground';
import { smoothScrollToElement } from './utils/smoothScroll';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to requested section if URL has hash or state
  useEffect(() => {
    if (location.pathname === '/about') {
      smoothScrollToElement('about');
      setActiveSection('about');
    } else if (location.pathname === '/projects') {
      smoothScrollToElement('projects');
      setActiveSection('projects');
    } else if (location.pathname === '/') {
      if (location.hash) {
        const id = location.hash.replace('#', '');
        smoothScrollToElement(id);
        setActiveSection(id);
      }
    }
  }, [location.pathname, location.hash]);

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
    } else {
      smoothScrollToElement(sectionId);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-[#0b0f19] text-[#f8fafc] font-sans selection:bg-[#38bdf8] selection:text-[#0b0f19] overflow-x-hidden w-full">
      {/* Coding background: editor grid, IDE line numbers, glow */}
      <CodingBackground />

      {/* Floating Right Vertical Nav & Scroll-to-Top Button */}
      <FloatingRightNav activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main content container: clear right margin on mobile & desktop for the vertical dock */}
      <main className="flex-1 relative pr-11 pl-1 sm:px-14 lg:pl-14 lg:pr-16 w-full overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Home onSectionChange={setActiveSection} />} />
          <Route path="/about" element={<Home onSectionChange={setActiveSection} />} />
          <Route path="/projects" element={<Home onSectionChange={setActiveSection} />} />
        </Routes>
      </main>
    </div>
  );
}
