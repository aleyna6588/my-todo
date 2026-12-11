import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  life: number
}

export default function Fireflies() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    let particles: Particle[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: 1 + Math.random() * 2,
      life: Infinity,
    }))
    const mouse = { x: -999, y: -999 }
    let frame = 0

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const color = getComputedStyle(document.documentElement).getPropertyValue('--spark').trim()
      particles = particles.filter((p) => p.life > 0)
      for (const p of particles) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const near = Math.hypot(dx, dy) < 110
        p.x += p.vx + (near ? dx * 0.015 : 0)
        p.y += p.vy + (near ? dy * 0.015 : 0)
        p.life -= 1
        if (p.life === Infinity) {
          p.x = (p.x + canvas.width) % canvas.width
          p.y = (p.y + canvas.height) % canvas.height
        }
        ctx.globalAlpha =
          p.life === Infinity ? 0.45 + 0.4 * Math.sin(time / 600 + p.size * 9) : Math.max(p.life / 60, 0)
        ctx.fillStyle = color
        ctx.shadowColor = color
        ctx.shadowBlur = 14
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const burst = (e: Event) => {
      const box = e.target as HTMLInputElement
      if (box.type !== 'checkbox' || !box.checked) return
      const { left, top } = box.getBoundingClientRect()
      for (let i = 0; i < 36; i++) {
        const angle = (i / 36) * Math.PI * 2
        const speed = 1 + Math.random() * 3
        particles.push({
          x: left + 11, y: top + 11,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          size: 1 + Math.random() * 2, life: 60,
        })
      }
    }
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    document.addEventListener('change', burst)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('change', burst)
    }
  }, [])

  return <canvas ref={ref} className="fireflies" aria-hidden="true" />
}
