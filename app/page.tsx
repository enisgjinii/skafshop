import { ComingSoonHero } from '@/components/coming-soon-hero'
import { DotSwarm } from '@/components/dot-swarm'

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04050a] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <DotSwarm />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.14),transparent_45%),radial-gradient(circle_at_80%_25%,rgba(168,85,247,0.14),transparent_42%),radial-gradient(circle_at_50%_65%,rgba(14,165,233,0.08),transparent_45%),linear-gradient(to_bottom,rgba(2,6,23,0.08),rgba(2,6,23,0.92))]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(2,6,23,0.5)_100%)]" />

      <ComingSoonHero />
    </main>
  )
}