'use client'

import { motion } from 'framer-motion'

const subtitle = 'Coming Soon'
const chars = subtitle.split('')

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
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
          className="relative mx-auto mt-2 max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl"
        >
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-cyan-200/35 blur-[6px]"
            animate={{ opacity: [0.5, 0.95, 0.5] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {subtitle}
          </motion.span>

          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <motion.span
              className="absolute inset-y-0 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/55 to-transparent blur-[1px]"
              animate={{ x: ['-120%', '320%'] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
            />
          </motion.span>

          <span className="relative text-white [text-shadow:0_0_22px_rgba(96,165,250,0.55)]">
            {chars.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                className="inline-block"
                initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: [0, -3, 0], filter: 'blur(0px)' }}
                transition={{
                  delay: 0.38 + index * 0.06,
                  duration: 0.55,
                  y: {
                    delay: 1.2 + index * 0.04,
                    duration: 1.9,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>
        </motion.h1>
      </motion.div>
    </section>
  )
}