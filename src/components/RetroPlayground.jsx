import React, { useState, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTerminal, FiCheckCircle } from 'react-icons/fi';
import { IoGameControllerOutline } from 'react-icons/io5';

const Lab2DGame = lazy(() => import('./Lab2DGame'));

export default function RetroPlayground() {
  const [macText, setMacText] = useState('bonjour.sh');
  const [clickedSticker, setClickedSticker] = useState(null);

  const samplePrompts = [
    'bonjour.sh',
    'npm run dev',
    'while(true) { coder(); }',
    'git push origin main',
    'React + Django',
    'code propre',
    'Antananarivo, MG',
  ];

  const handleNextText = () => {
    const currentIdx = samplePrompts.indexOf(macText);
    const nextIdx = (currentIdx + 1) % samplePrompts.length;
    setMacText(samplePrompts[nextIdx]);
  };

  const stickers = [
    { id: 1, text: 'code propre', color: 'bg-[#bae6fd] text-[#0369a1]', rotate: '-rotate-6' },
    { id: 2, text: 'détails soignés', color: 'bg-[#c7d2fe] text-[#3730a3]', rotate: 'rotate-3' },
    { id: 3, text: 'expérience utilisateur', color: 'bg-[#fef08a] text-[#854d0e]', rotate: 'rotate-6' },
    { id: 4, text: 'passion web', color: 'bg-[#bbf7d0] text-[#166534]', rotate: '-rotate-3' },
    { id: 5, text: 'architecture logicielle', color: 'bg-[#fbcfe8] text-[#9d174d]', rotate: 'rotate-12' },
    { id: 6, text: 'veille techno', color: 'bg-[#fed7aa] text-[#9a3412]', rotate: '-rotate-12' },
    { id: 7, text: 'open source', color: 'bg-[#ddd6fe] text-[#5b21b6]', rotate: 'rotate-2' },
  ];

  return (
    <section id="playground" className="py-12 sm:py-16 md:py-24 max-w-6xl mx-auto px-4 relative overflow-x-clip">
      
      {/* Title with smooth scroll entrance */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8 sm:mb-12"
      >
        <span className="font-handwriting text-xl sm:text-2xl text-[#fef08a] -rotate-2 inline-block">
          espace créatif
        </span>
        <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-[#f8fafc] font-black tracking-wide mt-1">
          LABORATOIRE
        </h2>
        <p className="font-code text-[11px] sm:text-xs text-[#94a3b8] mt-1 sm:mt-2">
          // Mini-jeu 2D en Three.js, expérimentations et concepts d&apos;interfaces
        </p>
      </motion.div>

      {/* Pinboard Canvas */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-[#111726]/80 border-2 border-dashed border-[#1e293b] rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 min-h-[340px] sm:min-h-[480px] flex flex-col items-center justify-center overflow-hidden shadow-2xl backdrop-blur-sm"
      >
        
        {/* Decorative corner tapes */}
        <div className="scotch-tape scotch-tape-blue -top-3 -left-3 rotate-45" />
        <div className="scotch-tape scotch-tape-yellow -top-3 -right-3 -rotate-45" />
        <div className="scotch-tape scotch-tape-yellow -bottom-3 -left-3 -rotate-45" />
        <div className="scotch-tape scotch-tape-blue -bottom-3 -right-3 rotate-45" />

        {/* Mini-jeu 2D Three.js intégré dans le laboratoire */}
        <div className="w-full relative z-10">
          <Suspense
            fallback={
              <div className="w-full max-w-3xl mx-auto aspect-[16/10] rounded-2xl border-2 border-[#1e293b] bg-[#080d1a] flex items-center justify-center font-code text-xs text-[#38bdf8]">
                Chargement du mini-jeu Three.js...
              </div>
            }
          >
            <Lab2DGame />
          </Suspense>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center w-full max-w-4xl relative z-10 mt-8 sm:mt-12 pt-8 border-t border-dashed border-[#1e293b]/80">
          
          {/* Left mini polaroids & notes */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-4 sm:gap-6">
            <motion.div 
              whileHover={{ scale: 1.07, rotate: -3, y: -6 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              className="polaroid-frame w-40 sm:w-48 text-center -rotate-6 shadow-polaroid cursor-pointer"
            >
              <div className="scotch-tape scotch-tape-yellow -top-3 left-1/2 -translate-x-1/2 rotate-2" />
              <div className="w-full h-24 sm:h-32 bg-[#1e293b] rounded flex items-center justify-center text-3xl sm:text-4xl text-[#38bdf8]">
                <IoGameControllerOutline />
              </div>
              <p className="font-handwriting text-xs sm:text-sm text-slate-800 font-bold mt-2">
                loisirs & détente
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.08, rotate: 0 }}
              className="p-2.5 sm:p-3 bg-[#fef08a] text-[#713f12] rounded-lg shadow-sticker font-handwriting text-sm sm:text-base -rotate-2 max-w-[190px] sm:max-w-[200px] cursor-pointer"
            >
              "La simplicité est la sophistication suprême."
            </motion.div>
          </div>

          {/* Center: Retro Macintosh Computer with click reaction & fluid spring */}
          <div className="md:col-span-4 flex justify-center my-2 sm:my-4 md:my-0">
            <motion.div 
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleNextText}
              className="w-48 sm:w-60 md:w-64 bg-[#cbd5e1] rounded-2xl p-3.5 sm:p-5 shadow-2xl border-4 border-[#94a3b8] flex flex-col items-center cursor-pointer select-none relative"
            >
              <div className="scotch-tape scotch-tape-blue -top-3 left-1/2 -translate-x-1/2 rotate-1" />

              {/* Macintosh Screen Bezel */}
              <div className="w-full aspect-[4/3] bg-[#0f172a] rounded-lg border-4 border-[#64748b] flex flex-col items-center justify-center p-2.5 sm:p-3 relative overflow-hidden shadow-inner">
                {/* CRT Scanline effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent bg-[length:100%_4px] pointer-events-none" />
                
                <AnimatePresence mode="wait">
                  <motion.span 
                    key={macText}
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.9 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="font-pixel text-base sm:text-xl md:text-2xl text-[#38bdf8] drop-shadow-[0_0_8px_#38bdf8] text-center"
                  >
                    {macText}
                  </motion.span>
                </AnimatePresence>

                <span className="absolute bottom-1.5 sm:bottom-2 right-1.5 sm:right-2 text-[8px] sm:text-[9px] font-code text-[#4ade80] flex items-center gap-1 animate-pulse">
                  <FiTerminal />
                  <span>[cliquez]</span>
                </span>
              </div>

              {/* Floppy drive slot */}
              <div className="w-3/4 h-1.5 sm:h-2 bg-[#64748b] rounded-full mt-3 sm:mt-4 mb-2 shadow-inner" />
              {/* Retro Logo representation */}
              <div className="flex items-center gap-1.5 self-start pl-1 sm:pl-2">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#38bdf8]" />
                <span className="font-pixel text-[7px] sm:text-[8px] text-[#475569] uppercase font-bold">Terminal 128k</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Scattered Stickers with spring hover */}
          <div className="md:col-span-4 flex flex-wrap justify-center md:justify-end gap-2 sm:gap-3">
            {stickers.map((s) => (
              <motion.button
                key={s.id}
                onClick={() => setClickedSticker(s.text)}
                whileHover={{ scale: 1.14, rotate: 0, y: -3 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider shadow-sticker transition-shadow cursor-pointer ${s.color} ${s.rotate}`}
              >
                {s.text}
              </motion.button>
            ))}
          </div>

        </div>

        {/* Feedback message when clicking a sticker with smooth fade */}
        <AnimatePresence>
          {clickedSticker && (
            <motion.div 
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.3, type: 'spring', stiffness: 350, damping: 25 }}
              className="mt-6 sm:mt-8 px-3 sm:px-4 py-1 sm:py-1.5 bg-[#0b0f19] border border-[#38bdf8] text-[#38bdf8] rounded-full font-code text-[11px] sm:text-xs flex items-center gap-2 shadow-glowCyan max-w-full"
            >
              <FiCheckCircle />
              <span>Sélection : "{clickedSticker}"</span>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>

      {/* Decorative separator */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl mx-auto mt-14 sm:mt-20 pt-4 border-b border-dashed border-[#1e293b]/80 relative text-center"
      >
        <span className="px-3 sm:px-4 bg-[#0b0f19] text-[#64748b] text-[10px] sm:text-[11px] font-code">
          &lt;section id="contact" /&gt;
        </span>
      </motion.div>

    </section>
  );
}
