import React from 'react';
import useTheme from '../hooks/useTheme';
import { useLocation } from 'react-router-dom';

export default function DarkTechBackground() {
  const { theme } = useTheme();
  const location = useLocation();

  // Determine position based on current page
  let positionClass = "top-[-30%] left-[-15%] translate-x-0"; // Home default
  if (location.pathname === '/about') {
    positionClass = "top-[-40%] left-[50%] -translate-x-1/2";
  } else if (location.pathname === '/projects') {
    positionClass = "top-[-30%] left-[115%] -translate-x-full";
  }

  // Stronger glow in dark mode, very subtle in light mode
  const glowColor = theme === 'dark'
    ? 'radial-gradient(circle, rgba(255,215,135,0.22) 0%, rgba(200,140,60,0.08) 40%, rgba(0,0,0,0) 70%)'
    : 'radial-gradient(circle, rgba(255,200,80,0.10) 0%, rgba(200,140,60,0.03) 40%, rgba(0,0,0,0) 70%)';

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <div 
        className={`absolute w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] rounded-full transition-all duration-[1000ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${positionClass}`}
        style={{
          background: glowColor,
          filter: 'blur(100px)'
        }}
      />
    </div>
  );
}
