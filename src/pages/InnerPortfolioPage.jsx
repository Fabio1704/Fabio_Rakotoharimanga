import React, { useState, useCallback } from 'react';
import Home from './Home';
import CodingBackground from '../components/CodingBackground';
import FloatingRightNav from '../components/FloatingRightNav';
import { smoothScrollToElement } from '../utils/smoothScroll';

export default function InnerPortfolioPage() {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId);
    smoothScrollToElement(sectionId);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative bg-[#0b0f19] text-[#f8fafc] font-sans selection:bg-[#38bdf8] selection:text-[#0b0f19] overflow-x-hidden w-full">
      <CodingBackground />
      <FloatingRightNav activeSection={activeSection} onNavigate={handleNavigate} />
      <main className="flex-1 relative sm:px-14 lg:pl-14 lg:pr-16 w-full overflow-x-hidden">
        <Home onSectionChange={setActiveSection} />
      </main>
    </div>
  );
}
