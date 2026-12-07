import React from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
  pageInitial: (dir) => ({ 
    opacity: 0, 
    x: dir > 0 ? 100 : -100 
  }),
  pageAnimate: { 
    opacity: 1, 
    x: 0 
  },
  pageExit: (dir) => ({ 
    opacity: 0, 
    x: dir > 0 ? -100 : 100 
  })
};

export default function PageSlider({ children, direction }) {
  return (
    <motion.div
      custom={direction}
      variants={pageVariants}
      initial="pageInitial"
      animate="pageAnimate"
      exit="pageExit"
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
