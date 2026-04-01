'use client'

import { motion } from 'framer-motion'

const subtitle = 'Coming Soon'

export function ComingSoonHero() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-4xl text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08, duration: 0.5 }}
          className="mx-auto mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs text-zinc-200/90 backdrop-blur"
        >
          Premium launch experience
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.38, duration: 0.55, ease: 'easeOut' }}
          className="mx-auto mt-2 max-w-2xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl"
        >
          {subtitle}
        </motion.h1>
      </motion.div>
    </section>
  )
}