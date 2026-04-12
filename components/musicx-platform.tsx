'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion'
import { 
  CheckCircle2, Globe2, Lock, Sparkles, TrendingUp, UserCheck, 
  Music, Award, DollarSign, Users, Calendar, BarChart3, 
  ArrowRight, Star, Shield, Zap, Target, PlayCircle,
  Upload, FileText, MessageSquare, Clock, Activity, Cpu, ChevronDown, Menu, X
} from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { catalogSubmissionSchema, type CatalogSubmissionInput } from '@/lib/submission-schema'
import { DotSwarm } from '@/components/dot-swarm'
import { ThemeToggle } from '@/components/theme-toggle'
import { CyberpunkScene } from '@/components/cyberpunk-scene'
import * as Select from '@radix-ui/react-select'

type SubmissionState = {
  id: string
  claimToken: string
}

const heroStats = [
  { value: '$45M+', label: 'Catalogs Purchased', icon: DollarSign },
  { value: '1,200+', label: 'Artists Paid', icon: Users },
  { value: '72hrs', label: 'Average Payment Time', icon: Clock },
  { value: '98%', label: 'Seller Satisfaction', icon: Award },
]

const serviceCards = [
  {
    title: 'Instant Cash Offers',
    body: 'We provide immediate cash offers for quality music catalogs based on performance data and market analysis.',
    icon: DollarSign,
    color: 'bg-green-400',
  },
  {
    title: 'Professional Valuation',
    body: 'Our team of industry experts evaluates your catalog using streaming data, revenue history, and market trends.',
    icon: BarChart3,
    color: 'bg-green-400',
  },
  {
    title: 'Fast Transactions',
    body: 'From submission to payment in under 72 hours. We handle all paperwork and legal processes.',
    icon: Zap,
    color: 'bg-green-400',
  },
  {
    title: 'All Genres Welcome',
    body: 'We purchase catalogs across all genres and platforms - from emerging artists to established labels.',
    icon: Music,
    color: 'bg-lime-400',
  },
]

const processSteps = [
  {
    title: 'Submit Profile',
    description: 'Share your catalog details, YouTube links, and upload screenshots of your platform analytics.',
    icon: Upload,
    step: '01',
  },
  {
    title: 'Our Review',
    description: 'We analyze your streaming data, revenue, and market potential within 24 hours.',
    icon: BarChart3,
    step: '02',
  },
  {
    title: 'Cash Offer',
    description: 'Receive a competitive cash offer based on our professional valuation.',
    icon: DollarSign,
    step: '03',
  },
  {
    title: 'Get Paid',
    description: 'Accept our offer and receive payment within 72 hours of signing.',
    icon: CheckCircle2,
    step: '04',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Independent Artist',
    content: 'Music X Crack paid me $150K for my catalog in just 3 days. The process was transparent and professional throughout.',
    avatar: '👩‍🎤',
    rating: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Label Owner',
    content: 'They offered the best price for our catalog and handled everything. Got paid faster than any other company we spoke with.',
    avatar: '🎵',
    rating: 5,
  },
  {
    name: 'Elena Kowalski',
    role: 'Music Producer',
    content: 'Sold my entire catalog to Music X Crack. They valued it higher than I expected and the payment was instant.',
    avatar: '🎹',
    rating: 5,
  },
]

const acquisitionMetrics = [
  { label: 'Average Deal Size', value: '$250K+', change: '+23%' },
  { label: 'Time to Close', value: '14 days', change: '-40%' },
  { label: 'Success Rate', value: '94%', change: '+12%' },
  { label: 'Client Retention', value: '98%', change: '+8%' },
]

function parseLinks(input: string) {
  return input
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

function getInvalidYoutubeLink(links: string[]) {
  return links.find((link) => !/youtube\.com|youtu\.be/i.test(link))
}

// Animation variants for consistent animations throughout the app
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.6, -0.05, 0.01, 0.99] 
    }
  }
}

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.6, -0.05, 0.01, 0.99] 
    }
  }
}

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.6, -0.05, 0.01, 0.99] 
    }
  }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.5, 
      ease: [0.6, -0.05, 0.01, 0.99] 
    }
  }
}

const slideInFromBottom = {
  hidden: { opacity: 0, y: 100 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.6, -0.05, 0.01, 0.99] 
    }
  }
}

function CustomSelect({ 
  placeholder, 
  value, 
  onValueChange, 
  options 
}: { 
  placeholder: string;
  value?: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <Select.Root value={value} onValueChange={onValueChange}>
      <Select.Trigger className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400 flex items-center justify-between">
        <Select.Value placeholder={placeholder} />
        <Select.Icon>
          <ChevronDown className="h-4 w-4" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="overflow-hidden rounded-lg border border-border bg-card shadow-lg z-50">
          <Select.Viewport className="p-1">
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className="relative flex cursor-pointer select-none items-center rounded-md px-3 py-2 text-sm text-foreground hover:bg-accent focus:bg-accent outline-none"
              >
                <Select.ItemText>{option.label}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}

function AnimatedCounter({ value, duration = 2 }: { value: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState('0')
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) {
      const numericValue = parseInt(value.replace(/[^0-9]/g, ''))
      if (!isNaN(numericValue)) {
        let current = 0
        const increment = numericValue / (duration * 60)
        const timer = setInterval(() => {
          current += increment
          if (current >= numericValue) {
            setDisplayValue(value)
            clearInterval(timer)
          } else {
            const suffix = value.replace(/[0-9]/g, '').replace('.', '')
            setDisplayValue(Math.floor(current) + suffix)
          }
        }, 1000 / 60)
        return () => clearInterval(timer)
      } else {
        setDisplayValue(value)
      }
    }
  }, [inView, value, duration])

  return <span ref={ref}>{displayValue}</span>
}

function ValuationCalculator() {
  const [streams, setStreams] = useState('')
  const [tracks, setTracks] = useState('')
  const [revenue, setRevenue] = useState('')
  const [valuation, setValuation] = useState<number | null>(null)

  const calculateValuation = () => {
    const streamCount = parseInt(streams) || 0
    const trackCount = parseInt(tracks) || 1
    const monthlyRev = parseInt(revenue) || 0
    
    // Simplified valuation formula
    const baseMultiplier = 15
    const streamValue = (streamCount / 1000) * 0.5
    const catalogMultiplier = Math.log(trackCount + 1) * 2
    const revenueMultiplier = monthlyRev * baseMultiplier
    
    const estimatedValue = streamValue + catalogMultiplier + revenueMultiplier
    setValuation(Math.max(estimatedValue, 1000))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-border bg-card p-6 backdrop-blur"
    >
      <h3 className="mb-4 text-xl font-bold text-foreground">Quick Valuation</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-muted-foreground mb-1">Total Streams</label>
          <input
            type="number"
            value={streams}
            onChange={(e) => setStreams(e.target.value)}
            placeholder="1,000,000"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
          />
        </div>
        <div>
          <label className="block text-sm text-muted-foreground mb-1">Number of Tracks</label>
          <input
            type="number"
            value={tracks}
            onChange={(e) => setTracks(e.target.value)}
            placeholder="50"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
          />
        </div>
        <div>
          <label className="block text-sm text-muted-foreground mb-1">Monthly Revenue ($)</label>
          <input
            type="number"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            placeholder="5,000"
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
          />
        </div>
        <button
          onClick={calculateValuation}
          className="w-full rounded-lg bg-green-400 px-4 py-3 font-semibold text-black transition hover:bg-green-500"
        >
          Calculate Value
        </button>
        {valuation && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-lg border border-green-400/30 bg-green-400/10 p-4 text-center"
          >
            <p className="text-sm text-green-400">Estimated Value</p>
            <p className="text-2xl font-bold text-green-400">${valuation.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">*Preliminary estimate</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export function MusicXPlatform() {
  const defaultFormValues: Partial<CatalogSubmissionInput> = {
    preferredLanguage: 'en',
    monthlyRevenueRange: '0-1k',
    rightsOwnership: 'full',
    youtubeLinks: [],
    spotifyUrl: '',
    appleMusicUrl: '',
    tiktokUrl: '',
    driveFolderUrl: '',
    notes: '',
    acceptsTerms: false,
    wantsAccount: false,
  }

  const [step, setStep] = useState(0)
  const [youtubeText, setYoutubeText] = useState('')
  const [submission, setSubmission] = useState<SubmissionState | null>(null)
  const [error, setError] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [showCalculator, setShowCalculator] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const heroRef = useRef<HTMLDivElement>(null)
  const heroInView = useInView(heroRef, { once: true })
  const heroControls = useAnimation()

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CatalogSubmissionInput>({
    resolver: zodResolver(catalogSubmissionSchema),
    mode: 'onTouched',
    defaultValues: defaultFormValues,
  })

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (heroInView) {
      heroControls.start('visible')
    }
  }, [heroControls, heroInView])

  const progressWidthClass = ['w-1/3', 'w-2/3', 'w-full'][step] ?? 'w-1/3'

  const nextStep = async () => {
    setError('')

    const fieldsByStep: Array<Array<keyof CatalogSubmissionInput>> = [
      ['artistName', 'country', 'preferredLanguage', 'monthlyRevenueRange', 'rightsOwnership'],
      ['spotifyUrl', 'appleMusicUrl', 'tiktokUrl', 'driveFolderUrl'],
      ['acceptsTerms', 'wantsAccount'],
    ]

    if (step === 1) {
      const links = parseLinks(youtubeText)
      setValue('youtubeLinks', links, { shouldValidate: true })

      if (links.length === 0) {
        setError('Please add at least one YouTube channel or video URL before continuing.')
        await trigger('youtubeLinks', { shouldFocus: true })
        return
      }

      const invalidYoutubeLink = getInvalidYoutubeLink(links)
      if (invalidYoutubeLink) {
        setError(`Only YouTube links are allowed in this box. Invalid link: ${invalidYoutubeLink}`)
        await trigger('youtubeLinks', { shouldFocus: true })
        return
      }
    }

    const valid = await trigger(fieldsByStep[step], { shouldFocus: true })

    if (step === 1) {
      const linksValid = await trigger('youtubeLinks', { shouldFocus: true })
      if (!linksValid) return
    }

    if (valid && step < 2) setStep((s) => s + 1)
  }

  const prevStep = () => {
    setError('')
    setStep((s) => Math.max(0, s - 1))
  }

  const onSubmit = handleSubmit(async (values) => {
    setError('')
    setIsSubmitting(true)

    try {
      const links = parseLinks(youtubeText)
      const payload = { ...values, youtubeLinks: links }

      const result = catalogSubmissionSchema.safeParse(payload)
      if (!result.success) {
        const errorMessages = Object.values(result.error.flatten().fieldErrors)
          .flat()
          .join(', ')
        setError(`Please fix these errors: ${errorMessages}`)
        setIsSubmitting(false)
        return
      }

      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        setError(errorData?.message ?? `Server error (${response.status}). Please try again.`)
        return
      }

      const data = await response.json()

      if (!data?.ok) {
        setError(data?.message ?? 'Submission failed. Please try again.')
        return
      }

      // Success - show confirmation
      setSubmission({
        id: data.submissionId,
        claimToken: data.claim.claimToken,
      })

      // Reset form after successful submission
      if (resetTimeoutRef.current) {
        clearTimeout(resetTimeoutRef.current)
      }

      resetTimeoutRef.current = setTimeout(() => {
        setSubmission(null)
        setStep(0)
        setYoutubeText('')
        setError('')
        reset(defaultFormValues)
      }, 3000)

    } catch (error) {
      console.error('Submission error:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  })

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground transition-colors duration-500">
      {/* Three.js 3D Scene */}
      <CyberpunkScene />
      
      {/* Simple Background */}
      <div className="pointer-events-none absolute inset-0 z-1">
        <div className="absolute inset-0 bg-background/98 backdrop-blur-md" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
          className="sticky top-0 z-50 backdrop-blur-md"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
            <motion.div 
              className="flex items-center justify-between rounded-2xl border border-border bg-card/95 px-4 sm:px-6 py-3 backdrop-blur-lg shadow-lg"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.div
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05, x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.span 
                  className="text-lg sm:text-xl font-bold text-green-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Music X Crack
                </motion.span>
              </motion.div>
              <div className="flex items-center gap-2 sm:gap-4">
                <motion.nav 
                  className="hidden md:flex items-center gap-4 lg:gap-6"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {[
                    { href: "#services", label: "Services" },
                    { href: "#process", label: "Process" },
                    { href: "#calculator", label: "Calculator" }
                  ].map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-green-400 transition-colors relative"
                      variants={fadeInUp}
                      whileHover={{ y: -2, scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      {item.label}
                      <motion.div
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-green-400 origin-left"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.a>
                  ))}
                  <motion.a
                    href="#submission"
                    className="rounded-lg bg-green-400 px-4 lg:px-6 py-2 text-sm font-semibold text-black transition hover:bg-green-500 shadow-lg shadow-green-400/25"
                    variants={scaleIn}
                    whileHover={{ scale: 1.05, y: -2, boxShadow: "0 10px 25px rgba(34, 197, 94, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    Submit
                  </motion.a>
                </motion.nav>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <ThemeToggle />
                </motion.div>
                <motion.button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <AnimatePresence mode="wait">
                    {mobileMenuOpen ? (
                      <motion.div
                        key="x"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="h-5 w-5 text-foreground" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu className="h-5 w-5 text-foreground" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.header>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="md:hidden border-b border-border bg-card/98 backdrop-blur-lg sticky top-[72px] z-40 overflow-hidden"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6">
                <motion.nav 
                  className="flex flex-col gap-3"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {[
                    { href: "#services", label: "Services" },
                    { href: "#process", label: "Process" },
                    { href: "#calculator", label: "Calculator" }
                  ].map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-green-400 transition-colors py-3 px-4 rounded-lg hover:bg-accent relative overflow-hidden group"
                      variants={fadeInLeft}
                      whileHover={{ x: 8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <motion.div
                        className="absolute inset-0 bg-green-400/10 origin-left"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                      <span className="relative">{item.label}</span>
                      <motion.div
                        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
                        initial={{ x: -10 }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight className="h-4 w-4 text-green-400" />
                      </motion.div>
                    </motion.a>
                  ))}
                  <motion.a
                    href="#submission"
                    className="rounded-lg bg-green-400 px-6 py-4 text-sm font-semibold text-black transition hover:bg-green-500 text-center mt-4 shadow-lg shadow-green-400/25 relative overflow-hidden"
                    variants={slideInFromBottom}
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2, 
                      boxShadow: "0 10px 25px rgba(34, 197, 94, 0.4)" 
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                    <span className="relative flex items-center justify-center gap-2">
                      Submit Catalog
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </motion.a>
                </motion.nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <section ref={heroRef} className="relative px-4 sm:px-6 py-16 sm:py-20 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 sm:gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
              <motion.div
                initial="hidden"
                animate={heroControls}
                variants={staggerContainer}
              >
                <motion.div
                  variants={fadeInUp}
                  className="mb-6"
                >
                  <motion.span 
                    className="inline-flex items-center gap-2 rounded-full border border-green-400/40 bg-green-400/10 px-4 py-2 text-sm font-medium text-green-400 shadow-lg shadow-green-400/10"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <DollarSign className="h-4 w-4" />
                    </motion.div>
                    We Buy Music Catalogs
                  </motion.span>
                </motion.div>

                <motion.h1
                  variants={fadeInUp}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
                >
                  <motion.span 
                    className="block text-foreground"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
                  >
                    Get Paid for
                  </motion.span>
                  <motion.span 
                    className="block text-green-400 relative"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
                  >
                    Your Music
                    <motion.div
                      className="absolute -inset-2 bg-green-400/20 rounded-lg -z-10"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.8, duration: 0.6 }}
                    />
                  </motion.span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground lg:text-xl"
                >
                  Music X Crack purchases music catalogs directly from artists and labels. Submit your catalog for a professional valuation and receive a cash offer.
                </motion.p>

                <motion.div
                  variants={fadeInUp}
                  className="mt-8 flex flex-col sm:flex-row gap-4"
                >
                  <motion.a
                    href="#submission"
                    className="group rounded-xl bg-green-400 px-6 sm:px-8 py-3 sm:py-4 font-semibold text-black transition hover:bg-green-500 shadow-lg shadow-green-400/25 relative overflow-hidden text-center"
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2,
                      boxShadow: "0 10px 25px rgba(34, 197, 94, 0.4)" 
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: '100%' }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                    <span className="relative flex items-center justify-center gap-2">
                      Get Started
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <ArrowRight className="h-4 w-4" />
                      </motion.div>
                    </span>
                  </motion.a>
                  <motion.button
                    onClick={() => setShowCalculator(true)}
                    className="rounded-xl border border-border bg-card px-6 sm:px-8 py-3 sm:py-4 font-medium text-foreground backdrop-blur transition hover:bg-accent hover:border-green-400/50 relative overflow-hidden"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-green-400/5"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative">Calculator</span>
                  </motion.button>
                </motion.div>

                {/* Stats */}
                <motion.div
                  variants={fadeInUp}
                  className="mt-8 sm:mt-12"
                >
                  <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                  >
                    {heroStats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className="group rounded-xl border border-border bg-card/90 backdrop-blur p-4 sm:p-6 hover:bg-card/80 transition-all duration-300 relative overflow-hidden"
                        variants={scaleIn}
                        whileHover={{ 
                          y: -8, 
                          scale: 1.02,
                          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" 
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-green-400/5 opacity-0 group-hover:opacity-100"
                          initial={{ scale: 0 }}
                          whileHover={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                        <motion.div
                          className="relative z-10"
                          initial={{ y: 10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                        >
                          <motion.div
                            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                          >
                            <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-green-400 mb-3" />
                          </motion.div>
                          <div className="text-xl sm:text-2xl font-bold text-green-400 mb-1">
                            <AnimatedCounter value={stat.value} />
                          </div>
                          <div className="text-xs sm:text-sm text-muted-foreground leading-tight">
                            {stat.label}
                          </div>
                        </motion.div>
                        <motion.div
                          className="absolute -top-2 -right-2 w-8 h-8 bg-green-400/10 rounded-full opacity-0 group-hover:opacity-100"
                          initial={{ scale: 0, rotate: 0 }}
                          whileHover={{ scale: 1, rotate: 180 }}
                          transition={{ duration: 0.4 }}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Right Side - Calculator Preview */}
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative order-first lg:order-last"
              >
                <div className="sticky top-24 sm:top-32 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    whileHover={{ y: -5 }}
                  >
                    <ValuationCalculator />
                  </motion.div>
                  
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-3"
                  >
                    <motion.h4 
                      className="text-sm font-medium text-muted-foreground mb-4"
                      variants={fadeInUp}
                    >
                      Live Metrics
                    </motion.h4>
                    {acquisitionMetrics.map((metric, index) => (
                      <motion.div
                        key={metric.label}
                        className="group flex items-center justify-between rounded-lg border border-border bg-card/95 backdrop-blur p-3 hover:bg-card transition-all duration-300 relative overflow-hidden"
                        variants={fadeInRight}
                        whileHover={{ 
                          x: 4, 
                          scale: 1.02,
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)" 
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-green-400/5 opacity-0 group-hover:opacity-100"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative text-sm text-muted-foreground">
                          {metric.label}
                        </span>
                        <div className="relative flex items-center gap-2">
                          <motion.span 
                            className="font-semibold text-foreground"
                            whileHover={{ scale: 1.05 }}
                          >
                            {metric.value}
                          </motion.span>
                          <motion.span 
                            className="text-xs text-green-400 font-medium"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1 + index * 0.1 }}
                            whileHover={{ scale: 1.1 }}
                          >
                            {metric.change}
                          </motion.span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="px-4 sm:px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
              className="text-center mb-12 sm:mb-16"
            >
              <motion.h2 
                className="text-3xl sm:text-4xl font-bold text-foreground lg:text-5xl mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Why Sell to{" "}
                <motion.span 
                  className="text-green-400 relative"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Music X Crack
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-green-400/30 rounded-full"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  />
                </motion.span>
              </motion.h2>
              <motion.p 
                className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                We are a music catalog acquisition company that purchases rights directly from artists and labels
              </motion.p>
            </motion.div>

            <motion.div 
              className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {serviceCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  className="group rounded-2xl border border-border bg-card/95 backdrop-blur p-6 transition-all duration-500 hover:border-green-400/40 hover:bg-card/80 relative overflow-hidden"
                  variants={fadeInUp}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)" 
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-green-400/5 via-transparent to-green-400/10 opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0, rotate: 180 }}
                    whileHover={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  <div className="relative z-10">
                    <motion.div 
                      className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${card.color} shadow-lg relative`}
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: [0, -5, 5, 0],
                        boxShadow: "0 8px 25px rgba(34, 197, 94, 0.4)" 
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div
                        animate={{ 
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.05, 0.95, 1] 
                        }}
                        transition={{ 
                          duration: 2, 
                          repeat: Infinity, 
                          ease: "easeInOut",
                          delay: index * 0.2 
                        }}
                      >
                        <card.icon className="h-6 w-6 text-black" />
                      </motion.div>
                      <motion.div
                        className="absolute inset-0 bg-white/20 rounded-lg"
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                    
                    <motion.h3 
                      className="text-lg font-semibold text-foreground mb-3 group-hover:text-green-400 transition-colors duration-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                    >
                      {card.title}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-sm text-muted-foreground leading-relaxed"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                    >
                      {card.body}
                    </motion.p>
                  </div>

                  <motion.div
                    className="absolute top-4 right-4 w-8 h-8 border-2 border-green-400/20 rounded-full opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0, rotate: 0 }}
                    whileHover={{ scale: 1, rotate: 360 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <motion.div
                      className="absolute inset-1 bg-green-400/30 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* What We Buy Section */}
        <section className="px-4 sm:px-6 py-16 sm:py-20 bg-muted/30">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-foreground lg:text-5xl">
                What <span className="text-green-400">Catalogs</span> We Buy
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                We purchase music catalogs across all genres and platforms, focusing on quality content with proven performance
              </p>
            </motion.div>

            <div className="grid gap-6 sm:gap-8 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Music className="h-6 w-6 text-green-400" />
                  <h3 className="text-lg font-semibold text-foreground">All Genres Welcome</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Hip-Hop & R&B</li>
                  <li>• Pop & Rock</li>
                  <li>• Electronic & EDM</li>
                  <li>• Country & Folk</li>
                  <li>• Jazz & Blues</li>
                  <li>• Classical & Instrumental</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <BarChart3 className="h-6 w-6 text-green-400" />
                  <h3 className="text-lg font-semibold text-foreground">Performance Criteria</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 10,000+ monthly streams</li>
                  <li>• Consistent revenue history</li>
                  <li>• Growing audience engagement</li>
                  <li>• Multi-platform presence</li>
                  <li>• Quality production value</li>
                  <li>• Clear ownership rights</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <DollarSign className="h-6 w-6 text-green-400" />
                  <h3 className="text-lg font-semibold text-foreground">Catalog Size</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Single tracks to full albums</li>
                  <li>• EP collections (3-8 tracks)</li>
                  <li>• Full discographies</li>
                  <li>• Label catalogs</li>
                  <li>• Producer beat libraries</li>
                  <li>• Remix packages</li>
                </ul>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-12 rounded-2xl border border-green-400/30 bg-green-400/5 p-8 text-center"
            >
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Our <span className="text-green-400">Valuation</span> Process
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                <div>
                  <div className="mb-2 text-lg font-semibold text-green-400">Analytics Review</div>
                  <p className="text-sm text-muted-foreground">
                    We analyze your streaming data, revenue trends, and audience demographics across all platforms
                  </p>
                </div>
                <div>
                  <div className="mb-2 text-lg font-semibold text-green-400">Market Analysis</div>
                  <p className="text-sm text-muted-foreground">
                    Our team evaluates market demand, genre trends, and comparable catalog sales in your space
                  </p>
                </div>
                <div>
                  <div className="mb-2 text-lg font-semibold text-green-400">Fair Offer</div>
                  <p className="text-sm text-muted-foreground">
                    Based on our analysis, we provide a competitive cash offer that reflects your catalog's true value
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-foreground lg:text-5xl">
                How It <span className="text-green-400">Works</span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Simple 4-step process from submission to deal
              </p>
            </motion.div>

            <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-4">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="relative rounded-2xl border border-border bg-card p-6 backdrop-blur">
                    <div className="mb-4 flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-400 shadow-lg shadow-green-400/30">
                        <step.icon className="h-5 w-5 text-black animate-pulse" />
                      </div>
                      <span className="text-2xl font-bold text-green-400 font-mono">{step.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                  
                  {index < processSteps.length - 1 && (
                    <div className="hidden xl:block absolute top-1/2 -right-4 w-8 h-0.5 bg-green-400 transform -translate-y-1/2 animate-pulse shadow-lg shadow-green-400/50" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* Calculator Modal */}
        <AnimatePresence>
          {showCalculator && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur p-4"
              onClick={() => setShowCalculator(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
              >
                <ValuationCalculator />
                <button
                  onClick={() => setShowCalculator(false)}
                  className="mt-4 w-full rounded-lg border border-border bg-muted py-2 text-foreground hover:bg-accent"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submission Form */}
        <section id="submission" className="px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-foreground lg:text-5xl">
                Sell Your <span className="text-green-400">Catalog</span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Submit your catalog for professional valuation and receive a cash offer
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-border bg-card/98 shadow-xl p-8 backdrop-blur lg:p-12"
            >
              <div className="mb-8 flex items-center justify-between">
                <h3 className="text-2xl font-semibold text-foreground">Catalog Sale Submission</h3>
                <span className="text-sm text-green-400">Step {step + 1} of 3</span>
              </div>

              <div className="mb-8 h-2 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-green-400"
                  initial={{ width: '33%' }}
                  animate={{ width: progressWidthClass.replace('w-', '').replace('1/3', '33%').replace('2/3', '66%').replace('full', '100%') }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {submission ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="rounded-2xl border border-green-400/30 bg-green-400/10 p-8 text-center backdrop-blur shadow-xl relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-green-400/5"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                  
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <CheckCircle2 className="mx-auto h-16 w-16 text-green-400 mb-6" />
                  </motion.div>
                  
                  <motion.h4 
                    className="text-2xl sm:text-3xl font-bold text-foreground mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    Submission Received!
                  </motion.h4>
                  
                  <motion.div 
                    className="space-y-3 text-sm bg-card/50 rounded-lg p-4 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Submission ID:</span>
                      <code className="font-mono text-green-400 bg-green-400/10 px-2 py-1 rounded">
                        {submission.id}
                      </code>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Claim Token:</span>
                      <code className="font-mono text-green-400 bg-green-400/10 px-2 py-1 rounded text-xs">
                        {submission.claimToken.slice(0, 20)}...
                      </code>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="space-y-4"
                  >
                    <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
                      Your submission is being processed by our analysis team. You'll receive an email with next steps within 24 hours.
                    </p>
                    
                    <div className="flex items-center justify-center gap-2 text-sm text-green-400">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Activity className="h-4 w-4" />
                      </motion.div>
                      Processing submission...
                    </div>
                    
                    <motion.p
                      className="text-xs text-muted-foreground"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                    >
                      This form will reset in 3 seconds
                    </motion.p>
                  </motion.div>
                </motion.div>
              ) : (
                <form className="space-y-6" onSubmit={onSubmit}>
                  <AnimatePresence mode="wait">
                    {step === 0 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Artist / Company Name
                          </label>
                          <input
                            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                            placeholder="Enter your artist or company name"
                            {...register('artistName')}
                          />
                          {errors.artistName && (
                            <span className="mt-1 block text-xs text-rose-300">{errors.artistName.message}</span>
                          )}
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Country</label>
                            <input
                              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                              placeholder="e.g., United States"
                              {...register('country')}
                            />
                            {errors.country && (
                              <span className="mt-1 block text-xs text-rose-300">{errors.country.message}</span>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Preferred Language</label>
                            <CustomSelect
                              placeholder="Select language"
                              value={undefined}
                              onValueChange={(value) => setValue('preferredLanguage', value as any)}
                              options={[
                                { value: 'en', label: 'English' },
                                { value: 'de', label: 'German' },
                                { value: 'sq', label: 'Albanian' }
                              ]}
                            />
                          </div>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Monthly Revenue Range</label>
                            <CustomSelect
                              placeholder="Select revenue range"
                              value={undefined}
                              onValueChange={(value) => setValue('monthlyRevenueRange', value as any)}
                              options={[
                                { value: '0-1k', label: '$0 - $1,000' },
                                { value: '1k-5k', label: '$1,000 - $5,000' },
                                { value: '5k-20k', label: '$5,000 - $20,000' },
                                { value: '20k+', label: '$20,000+' }
                              ]}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Rights Ownership</label>
                          <CustomSelect
                            placeholder="Select ownership type"
                            value={undefined}
                            onValueChange={(value) => setValue('rightsOwnership', value as any)}
                            options={[
                              { value: 'full', label: 'Full ownership' },
                              { value: 'partial', label: 'Partial ownership' },
                              { value: 'admin-only', label: 'Admin-only rights' }
                            ]}
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 1 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-medium text-muted-foreground mb-2">
                            YouTube Channel & Video Links
                          </label>
                          <div className="mb-2">
                            <p className="text-xs text-muted-foreground">
                              Include your main YouTube channel and your best-performing videos (one per line)
                            </p>
                            <p className="mt-1 text-xs text-amber-300/90">
                              Only YouTube URLs are valid here (use the Google Drive field below for screenshots)
                            </p>
                          </div>
                          <textarea
                            value={youtubeText}
                            onChange={(e) => {
                              setYoutubeText(e.target.value)
                              setValue('youtubeLinks', parseLinks(e.target.value), { shouldValidate: true })
                            }}
                            rows={6}
                            placeholder={`https://youtube.com/@yourartist
https://youtu.be/your-top-video
https://youtu.be/another-popular-song
https://music.youtube.com/channel/...`}
                            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                          />
                          <div className="mt-1 text-xs text-muted-foreground">
                            We use this data to analyze your audience engagement and streaming performance
                          </div>
                          {errors.youtubeLinks && (
                            <span className="mt-1 block text-xs text-rose-300">
                              {errors.youtubeLinks.message as string}
                            </span>
                          )}
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Spotify URL</label>
                            <input
                              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                              placeholder="https://open.spotify.com/..."
                              {...register('spotifyUrl')}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Apple Music URL</label>
                            <input
                              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                              placeholder="https://music.apple.com/..."
                              {...register('appleMusicUrl')}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">TikTok URL</label>
                            <input
                              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                              placeholder="https://tiktok.com/@..."
                              {...register('tiktokUrl')}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-muted-foreground mb-2">
                            Analytics Screenshots (Google Drive Folder)
                          </label>
                          <div className="mb-2 p-3 rounded-lg border border-green-400/20 bg-green-400/5">
                            <p className="text-xs text-muted-foreground mb-2">
                              <strong className="text-green-400">Required:</strong> Upload screenshots of your platform analytics to a shared Google Drive folder
                            </p>
                            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                              <li>YouTube Analytics (views, revenue, demographics)</li>
                              <li>Spotify for Artists dashboard</li>
                              <li>Apple Music for Artists analytics</li>
                              <li>Other streaming platform stats</li>
                            </ul>
                          </div>
                          <input
                            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                            placeholder="https://drive.google.com/drive/folders/..."
                            {...register('driveFolderUrl')}
                          />
                          <div className="mt-1 text-xs text-muted-foreground">
                            Make sure the folder is set to "Anyone with the link can view"
                          </div>
                          {errors.driveFolderUrl && (
                            <span className="mt-1 block text-xs text-rose-300">{errors.driveFolderUrl.message}</span>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Additional Notes (optional)
                          </label>
                          <textarea
                            rows={5}
                            className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-green-400 focus:outline-none focus:ring-1 focus:ring-green-400"
                            placeholder="Tell us more about your catalog, unique selling points, or special circumstances..."
                            {...register('notes')}
                          />
                        </div>

                        <div className="space-y-4">
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              className="mt-1 h-4 w-4 rounded border-border bg-background text-green-400 focus:ring-green-400"
                              {...register('acceptsTerms')}
                            />
                            <span className="text-sm text-foreground leading-relaxed">
                              I confirm that I have the legal rights to submit this catalog for evaluation and agree to the terms of service.
                            </span>
                          </label>
                          {errors.acceptsTerms && (
                            <span className="block text-xs text-rose-300 ml-7">{errors.acceptsTerms.message}</span>
                          )}

                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              className="mt-1 h-4 w-4 rounded border-border bg-background text-green-400 focus:ring-green-400"
                              {...register('wantsAccount')}
                            />
                            <span className="text-sm text-foreground leading-relaxed">
                              I would like to create a full account to track my submission and receive personalized insights.
                            </span>
                          </label>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="rounded-lg border border-rose-300/30 bg-rose-500/10 p-4 text-sm text-rose-200"
                    >
                      {error}
                    </motion.div>
                  )}

                  <div className="flex flex-wrap gap-4 pt-6">
                    {step > 0 && (
                      <motion.button
                        type="button"
                        onClick={prevStep}
                        className="rounded-lg border border-border bg-muted px-6 py-3 font-medium text-foreground transition hover:bg-accent"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Back
                      </motion.button>
                    )}

                    {step < 2 ? (
                      <motion.button
                        type="button"
                        onClick={nextStep}
                        className="rounded-lg bg-green-400 px-6 py-3 font-bold text-black transition hover:bg-lime-400 font-mono shadow-lg shadow-green-400/20"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        CONTINUE.exe
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="rounded-lg bg-green-400 px-6 py-3 font-bold text-black transition hover:bg-lime-400 disabled:cursor-not-allowed disabled:opacity-50 font-mono shadow-lg shadow-green-400/20"
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <Clock className="h-4 w-4 animate-spin" />
                            PROCESSING.sys
                          </span>
                        ) : (
                          'UPLOAD_CATALOG.exe'
                        )}
                      </motion.button>
                    )}
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl border border-green-400/30 bg-muted/40 p-12 text-center backdrop-blur lg:p-20 shadow-lg shadow-green-400/10"
            >
              <div className="relative z-10">
                <h2 className="text-4xl font-bold text-foreground lg:text-6xl">
                  Ready to <span className="text-green-400">Sell</span> Your Catalog?
                </h2>
                <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto lg:text-xl">
                  Join thousands of artists and labels who have received cash offers for their catalogs through our professional acquisition platform.
                </p>
                <motion.a
                  href="#submission"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-400 px-8 py-4 font-semibold text-black transition hover:bg-green-500 shadow-lg shadow-green-400/30"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Cash Offer
                  <ArrowRight className="h-5 w-5" />
                </motion.a>
              </div>
              <div className="absolute inset-0 bg-green-400/5 animate-pulse" />
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border px-4 sm:px-6 py-8 sm:py-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center justify-between gap-4 sm:gap-6 md:flex-row">
              <div className="flex items-center gap-3">
                <motion.span 
                  className="text-lg sm:text-xl font-bold text-green-400"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  Music X Crack
                </motion.span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-xs sm:text-sm text-muted-foreground text-center">
                <span>© 2025 Music X Crack. All rights reserved.</span>
                <div className="flex items-center gap-4">
                  <motion.a 
                    href="#" 
                    className="hover:text-foreground transition-colors duration-200"
                    whileHover={{ y: -1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    Privacy Policy
                  </motion.a>
                  <motion.a 
                    href="#" 
                    className="hover:text-foreground transition-colors duration-200"
                    whileHover={{ y: -1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    Terms of Service
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}