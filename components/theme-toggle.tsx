'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
    } else {
      setIsDark(prefersDark)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.classList.toggle('light', !isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <motion.button
      onClick={() => setIsDark(!isDark)}
      className="relative flex h-10 w-20 items-center rounded-full border border-green-400/30 bg-black/50 p-1 backdrop-blur transition-all hover:border-green-400/50"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-emerald-400 shadow-lg shadow-green-400/20"
        animate={{
          x: isDark ? 0 : 40,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        {isDark ? (
          <Moon className="h-4 w-4 text-black" />
        ) : (
          <Sun className="h-4 w-4 text-black" />
        )}
      </motion.div>
      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-medium text-green-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {isDark ? 'DARK' : 'LITE'}
      </span>
    </motion.button>
  )
}