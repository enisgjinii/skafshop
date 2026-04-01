'use client'

import { useEffect, useRef } from 'react'

type Dot = {
  angle: number
  radius: number
  speed: number
  size: number
  wobble: number
  hueShift: number
  drift: number
}

function createDots(count: number, maxRadius: number): Dot[] {
  return Array.from({ length: count }, (_, i) => {
    const seed = i / count
    const radius = Math.pow(seed, 0.78) * maxRadius

    return {
      angle: Math.random() * Math.PI * 2,
      radius,
      speed: 0.05 + Math.random() * 0.24,
      size: 0.7 + Math.random() * 1.8,
      wobble: Math.random() * Math.PI * 2,
      hueShift: Math.random() * 44 - 22,
      drift: (Math.random() - 0.5) * 28,
    }
  })
}

export function DotSwarm() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dots = createDots(1200, 640)
    let rafId = 0

    const pointer = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
      strength: 0,
      targetStrength: 0,
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.floor(window.innerWidth * dpr)
      const height = Math.floor(window.innerHeight * dpr)

      canvas.width = width
      canvas.height = height
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
    }

    const render = (time: number) => {
      const t = time * 0.001
      const w = canvas.width
      const h = canvas.height

      pointer.x += (pointer.targetX - pointer.x) * 0.08
      pointer.y += (pointer.targetY - pointer.y) * 0.08
      pointer.strength += (pointer.targetStrength - pointer.strength) * 0.08

      ctx.fillStyle = 'rgba(4, 5, 10, 0.28)'
      ctx.fillRect(0, 0, w, h)

      const cx = w * 0.5
      const cy = h * 0.52
      const px = w * pointer.x
      const py = h * pointer.y

      for (const dot of dots) {
        const pulse = Math.sin(t * 0.9 + dot.wobble)
        const radius = dot.radius + pulse * 14
        const angle = dot.angle + t * dot.speed

        const baseX = cx + Math.cos(angle * 1.08) * radius * 1.12 + Math.sin(t + dot.wobble) * dot.drift
        const baseY = cy + Math.sin(angle * 1.18 + dot.wobble * 0.6) * radius * 0.72

        const dx = px - baseX
        const dy = py - baseY
        const distSq = dx * dx + dy * dy
        const influence = Math.min((220 * 220) / (distSq + 1200), 1.2) * pointer.strength

        const x = baseX + dx * 0.12 * influence
        const y = baseY + dy * 0.12 * influence

        const distanceFactor = 1 - Math.min(radius / 720, 1)
        const alpha = 0.14 + distanceFactor * 0.88 + influence * 0.26
        const size = dot.size * (0.72 + distanceFactor * 0.55 + influence * 0.25)

        const hue = 226 + dot.hueShift + Math.sin(t * 0.45 + radius * 0.02) * 24
        const sparkle = Math.max(0, Math.sin(t * 2.4 + dot.wobble * 4.2))
        const warmMix = Math.max(0, Math.sin(t * 0.7 + dot.wobble * 2.6)) * 0.14

        ctx.beginPath()
        ctx.fillStyle = `hsla(${hue + warmMix * 90}, 92%, ${66 + sparkle * 10}%, ${alpha})`
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fill()

        if (sparkle > 0.92) {
          ctx.beginPath()
          ctx.fillStyle = `hsla(${hue + 70}, 94%, 74%, ${Math.min(alpha * 0.9, 0.9)})`
          ctx.arc(x, y, size * 0.55, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (pointer.strength > 0.02) {
        const gradient = ctx.createRadialGradient(px, py, 12, px, py, 210)
        gradient.addColorStop(0, 'rgba(125, 211, 252, 0.2)')
        gradient.addColorStop(0.4, 'rgba(96, 165, 250, 0.11)')
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0)')

        ctx.beginPath()
        ctx.fillStyle = gradient
        ctx.arc(px, py, 210, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(render)
    }

    resize()
    rafId = window.requestAnimationFrame(render)

    const handleMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.targetX = (event.clientX - rect.left) / rect.width
      pointer.targetY = (event.clientY - rect.top) / rect.height
      pointer.targetX = Math.min(Math.max(pointer.targetX, 0), 1)
      pointer.targetY = Math.min(Math.max(pointer.targetY, 0), 1)
      pointer.targetStrength = 1
    }

    const handleLeave = () => {
      pointer.targetStrength = 0
      pointer.targetX = 0.5
      pointer.targetY = 0.5
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseleave', handleLeave)
    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />
}