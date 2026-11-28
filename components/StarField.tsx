"use client"

import { useEffect, useRef } from "react"

type Star = {
  el: HTMLElement
  size: number
  x: number
  y: number
  vx: number // px per second
  vy: number
  phase: number
}

const MAX_SPEED = 46

// Little white stars that drift around inside their parent like snowflakes in a
// snow globe, bouncing softly off its edges. Put it inside a `relative` box.
export default function StarField({ count = 16 }: { count?: number }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = box.current
    if (!root) return
    let w = root.clientWidth
    let h = root.clientHeight
    const ro = new ResizeObserver(() => {
      w = root.clientWidth
      h = root.clientHeight
    })
    ro.observe(root)

    const stars: Star[] = Array.from(root.children).map((c) => {
      const el = c as HTMLElement
      const size = Number(el.dataset.size)
      const angle = Math.random() * Math.PI * 2
      const speed = 14 + Math.random() * 26
      return {
        el,
        size,
        x: Math.random() * Math.max(w - size, 1),
        y: Math.random() * Math.max(h - size, 1),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        phase: Math.random() * Math.PI * 2,
      }
    })

    const draw = (s: Star, t: number) => {
      const tilt = Math.sin(t / 1400 + s.phase) * 25
      s.el.style.opacity = "1"
      s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) rotate(${tilt}deg)`
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      stars.forEach((s) => draw(s, 0))
      return () => ro.disconnect()
    }

    let last = performance.now()
    let raf = requestAnimationFrame(function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      for (const s of stars) {
        // a little random drift so the paths wander, like a swirl in the globe
        s.vx += (Math.random() - 0.5) * 60 * dt
        s.vy += (Math.random() - 0.5) * 60 * dt
        const speed = Math.hypot(s.vx, s.vy)
        if (speed > MAX_SPEED) {
          s.vx = (s.vx / speed) * MAX_SPEED
          s.vy = (s.vy / speed) * MAX_SPEED
        }
        s.x += s.vx * dt
        s.y += s.vy * dt
        const maxX = Math.max(w - s.size, 0)
        const maxY = Math.max(h - s.size, 0)
        if (s.x < 0) {
          s.x = 0
          s.vx = Math.abs(s.vx)
        } else if (s.x > maxX) {
          s.x = maxX
          s.vx = -Math.abs(s.vx)
        }
        if (s.y < 0) {
          s.y = 0
          s.vy = Math.abs(s.vy)
        } else if (s.y > maxY) {
          s.y = maxY
          s.vy = -Math.abs(s.vy)
        }
        draw(s, now)
      }
      raf = requestAnimationFrame(tick)
    })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = 9 + ((i * 7) % 10) // 9–18px, varied but the same on server and client
        return (
          <span
            key={i}
            data-size={size}
            className="absolute left-0 top-0 select-none leading-none text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
            style={{ fontSize: size, opacity: 0 }}
          >
            ★
          </span>
        )
      })}
    </div>
  )
}
