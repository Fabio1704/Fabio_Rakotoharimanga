import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CodingBackground() {
  const [lineCount, setLineCount] = useState(65);

  useEffect(() => {
    const updateLines = () => {
      const docHeight = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      const lines = Math.min(Math.floor(docHeight / 28), 160);
      setLineCount(Math.max(lines, 60));
    };

    updateLines();
    window.addEventListener('resize', updateLines);
    window.addEventListener('scroll', updateLines);
    return () => {
      window.removeEventListener('resize', updateLines);
      window.removeEventListener('scroll', updateLines);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Deep dark base with subtle coding grid */}
      <div className="absolute inset-0 bg-[#0b0f19] coding-grid-bg opacity-80" />
      
      {/* Atmospheric ambient glows with gentle breathing animation */}
      <motion.div 
        animate={{ 
          scale: [1, 1.08, 1],
          opacity: [0.18, 0.25, 0.18]
        }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full filter blur-[110px]"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, #0369a1 70%, transparent 100%)' }}
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.12, 0.18, 0.12]
        }}
        transition={{ repeat: Infinity, duration: 11, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full filter blur-[120px]"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, #6366f1 70%, transparent 100%)' }}
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.06, 1],
          opacity: [0.12, 0.17, 0.12]
        }}
        transition={{ repeat: Infinity, duration: 13, ease: "easeInOut", delay: 2 }}
        className="absolute -bottom-40 left-1/3 w-[650px] h-[650px] rounded-full filter blur-[130px]"
        style={{ background: 'radial-gradient(circle, #fbbf24 0%, #d97706 70%, transparent 100%)' }}
      />

      {/* Code Editor Left Gutter (Line Numbers) */}
      <div className="hidden lg:flex flex-col absolute left-0 top-0 bottom-0 w-14 bg-[#080c14]/70 border-r border-[#1e293b]/60 pt-20 pb-16 font-code text-[11px] text-[#475569] items-end pr-3 leading-7 tracking-wider">
        {Array.from({ length: lineCount }).map((_, i) => (
          <span 
            key={i} 
            className={`transition-colors duration-200 ${
              (i + 1) % 10 === 0 ? 'text-[#38bdf8]/70 font-semibold' : ''
            }`}
          >
            {String(i + 1).padStart(2, '0')}
          </span>
        ))}
      </div>

      {/* Code Editor Right Gutter (Mini map / decorative code tokens) */}
      <div className="hidden xl:flex flex-col absolute right-4 top-28 opacity-25 font-code text-[10px] text-[#64748b] space-y-3 max-w-[200px]">
        <div>
          <span className="text-[#38bdf8]">import</span> &#123; Developpeur &#125; <span className="text-[#38bdf8]">from</span> <span className="text-[#4ade80]">'@fabio/portfolio'</span>;
        </div>
        <div className="text-[#64748b] pl-2">
          // Mode: Production
        </div>
        <div>
          <span className="text-[#c084fc]">const</span> stack = [
        </div>
        <div className="pl-4 text-[#fbbf24]">
          'React', 'Django',<br/>'Python', 'Tailwind'
        </div>
        <div>];</div>
        <div className="text-[#64748b] pl-2">
          /* Disponible pour missions */
        </div>
      </div>

    </div>
  );
}
