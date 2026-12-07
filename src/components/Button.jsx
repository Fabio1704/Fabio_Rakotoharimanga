import React from 'react'
import { motion } from 'framer-motion'

// Reusable button component with framer-motion
export default function Button({children, onClick, className = '', variant = 'primary', ...props}){
  const base = 'px-4 py-2 rounded-md font-medium transition-colors '
  const variants = {
    primary: 'bg-[var(--color-primary)] text-[var(--bg)] hover:opacity-80',
    ghost: 'bg-transparent border border-[var(--divider)] text-[var(--text)] hover:bg-[var(--divider)]'
  }
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ translateY: -2 }}
      onClick={onClick}
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
