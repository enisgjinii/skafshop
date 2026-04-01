'use client'

import { motion } from 'framer-motion'

const title = 'skafshop.com'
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

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-6 text-sm uppercase tracking-[0.28em] text-zinc-300"
        >
          {subtitle.split('').map((char, index) => (
            <motion.span
              key={`${char}-${index}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.04, duration: 0.35 }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.p>

        <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-8xl">
          {title.split('').map((char, index) => (
            <motion.span
              key={`${char}-${index}`}
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.38 + index * 0.045, duration: 0.42, ease: 'easeOut' }}
              className="inline-block bg-gradient-to-b from-white via-cyan-100 to-fuchsia-200 bg-clip-text text-transparent"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.05, duration: 0.55 }}
          className="mx-auto mt-5 h-px w-44 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.6 }}
          className="mx-auto mt-8 max-w-2xl text-pretty text-base text-zinc-300 md:text-lg"
        >
          The next shopping experience is almost ready.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.55 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-[#090b13] transition hover:scale-[1.03] hover:bg-cyan-100">
            Notify me
          </button>
          <button className="rounded-full border border-white/25 bg-white/5 px-6 py-2.5 text-sm font-medium text-zinc-100 transition hover:scale-[1.03] hover:bg-white/10">
            Explore preview
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}