import React, { useEffect } from 'react';
import RetroHero from '../components/RetroHero';
import RetroAbout from '../components/RetroAbout';
import RetroProjects from '../components/RetroProjects';
import RetroPlayground from '../components/RetroPlayground';
import RetroContact from '../components/RetroContact';
import { smoothScrollToElement } from '../utils/smoothScroll';

export default function Home({ onSectionChange }) {
  const scrollToContact = () => {
    smoothScrollToElement('contact');
  };

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'playground', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          if (onSectionChange) {
            onSectionChange(sections[i]);
          }
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onSectionChange]);

  return (
    <div className="relative z-10 pb-24 sm:pb-28 w-full overflow-x-hidden">
      <RetroHero onContactClick={scrollToContact} />
      <RetroAbout />
      <RetroProjects />
      <RetroPlayground />
      <RetroContact />
    </div>
  );
}
