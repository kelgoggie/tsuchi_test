"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

export type Floater = {
  src: string
  alt: string
  /** % of the box */
  left: number
  top: number
  /** % of the box width */
  size: number
  /** degrees */
  rot: number
  /** leave this one out of the phone layout (it appears in a separate strip there) */
  hideMobile?: boolean
}

type Piece = {
  el: HTMLDivElement | null
  x: number
  y: number
  vx: number // px per ms
  vy: number
  dragging: boolean
  startX: number
  startY: number
  originX: number
  originY: number
  samples: { t: number; x: number; y: number }[]
}

const MAX_SPEED = 3 // px/ms
const DECAY_MS = 450 // how quickly a throw slows down
const BOUNCE = 0.6

function newPiece(): Piece {
  return {
    el: null, x: 0, y: 0, vx: 0, vy: 0, dragging: false,
    startX: 0, startY: 0, originX: 0, originY: 0, samples: [],
  }
}

// Cut-out pieces that bob gently, grow on hover, and can be dragged and thrown
// around inside their box (they bounce off its edges).
export default function FloatingPieces({
  items,
  boxClassName = "aspect-[4/3] md:aspect-[2.7/1]",
  plain = false,
}: {
  items: Floater[]
  /** shape of the box (aspect ratio / visibility) */
  boxClassName?: string
  /** true: top/size are used as given at every width (no taller-phone-box adjustment) */
  plain?: boolean
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const pieces = useRef<Piece[]>([])
  const raf = useRef<number | null>(null)
  const last = useRef(0)

  function bounds(p: Piece) {
    const box = boxRef.current?.getBoundingClientRect()
    const slot = p.el?.parentElement?.getBoundingClientRect() // the piece's untransformed home
    if (!box || !slot) return { minX: -Infinity, maxX: Infinity, minY: -Infinity, maxY: Infinity }
    // the PNGs have transparent margins, so let the canvas overhang a little
    const m = slot.width * 0.18
    return {
      minX: box.left - slot.left - m,
      maxX: box.right - slot.right + m,
      minY: box.top - slot.top - m,
      maxY: box.bottom - slot.bottom + m,
    }
  }

  function apply(p: Piece) {
    if (p.el) p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
  }

  function tick(now: number) {
    const dt = Math.min(now - last.current, 40)
    last.current = now
    let moving = false
    for (const p of pieces.current) {
      if (!p || p.dragging) continue
      if (Math.abs(p.vx) < 0.02 && Math.abs(p.vy) < 0.02) {
        p.vx = 0
        p.vy = 0
        continue
      }
      moving = true
      const b = bounds(p)
      p.x += p.vx * dt
      p.y += p.vy * dt
      if (p.x < b.minX) {
        p.x = b.minX
        p.vx = Math.abs(p.vx) * BOUNCE
      } else if (p.x > b.maxX) {
        p.x = b.maxX
        p.vx = -Math.abs(p.vx) * BOUNCE
      }
      if (p.y < b.minY) {
        p.y = b.minY
        p.vy = Math.abs(p.vy) * BOUNCE
      } else if (p.y > b.maxY) {
        p.y = b.maxY
        p.vy = -Math.abs(p.vy) * BOUNCE
      }
      const decay = Math.exp(-dt / DECAY_MS)
      p.vx *= decay
      p.vy *= decay
      apply(p)
    }
    raf.current = moving ? requestAnimationFrame(tick) : null
  }

  function startLoop() {
    if (raf.current != null) return
    last.current = performance.now()
    raf.current = requestAnimationFrame(tick)
  }

  useEffect(
    () => () => {
      if (raf.current != null) cancelAnimationFrame(raf.current)
    },
    [],
  )

  function down(i: number, e: React.PointerEvent<HTMLDivElement>) {
    const p = pieces.current[i]
    e.currentTarget.setPointerCapture(e.pointerId)
    p.dragging = true
    p.vx = 0
    p.vy = 0
    p.startX = e.clientX
    p.startY = e.clientY
    p.originX = p.x
    p.originY = p.y
    p.samples = [{ t: performance.now(), x: e.clientX, y: e.clientY }]
    e.currentTarget.dataset.drag = "1"
  }

  function move(i: number, e: React.PointerEvent<HTMLDivElement>) {
    const p = pieces.current[i]
    if (!p.dragging) return
    const b = bounds(p)
    p.x = Math.min(b.maxX, Math.max(b.minX, p.originX + e.clientX - p.startX))
    p.y = Math.min(b.maxY, Math.max(b.minY, p.originY + e.clientY - p.startY))
    p.samples.push({ t: performance.now(), x: e.clientX, y: e.clientY })
    if (p.samples.length > 8) p.samples.shift()
    apply(p)
  }

  function up(i: number, e: React.PointerEvent<HTMLDivElement>) {
    const p = pieces.current[i]
    if (!p.dragging) return
    p.dragging = false
    delete e.currentTarget.dataset.drag
    // throw speed = movement over the last ~100ms of the drag
    const now = performance.now()
    const recent = p.samples.filter((s) => now - s.t < 100)
    if (recent.length >= 2) {
      const a = recent[0]
      const z = recent[recent.length - 1]
      const dt = Math.max(z.t - a.t, 1)
      const clamp = (v: number) => Math.max(-MAX_SPEED, Math.min(MAX_SPEED, v))
      p.vx = clamp((z.x - a.x) / dt)
      p.vy = clamp((z.y - a.y) / dt)
      startLoop()
    }
  }

  return (
    <div ref={boxRef} className={`relative w-full ${boxClassName}`}>
      {items.map((p, i) => (
        <div
          key={p.src}
          className={`absolute ${
            plain ? "top-[var(--t)] w-[var(--w)]" : "top-[var(--t-sm)] w-[var(--w-sm)] md:top-[var(--t)] md:w-[var(--w)]"
          } ${p.hideMobile ? "hidden md:block" : ""}`}
          style={
            {
              left: `${p.left}%`,
              "--w": `${p.size}%`,
              "--t": `${p.top}%`,
              // keeps each piece's centre in the same place in the taller mobile box
              "--t-sm": `${p.top + p.size * 0.551}%`,
              "--w-sm": `${p.size * 1.2}%`,
            } as React.CSSProperties
          }
        >
          <div
            ref={(el) => {
              if (!pieces.current[i]) pieces.current[i] = newPiece()
              pieces.current[i].el = el
            }}
            className="piece"
            onPointerDown={(e) => down(i, e)}
            onPointerMove={(e) => move(i, e)}
            onPointerUp={(e) => up(i, e)}
            onPointerCancel={(e) => up(i, e)}
          >
            <div
              className="floaty"
              style={{ "--rot": `${p.rot}deg`, "--float-delay": `${-i * 1.7}s` } as React.CSSProperties}
            >
              <div className="piece-inner">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={500}
                  height={500}
                  draggable={false}
                  sizes="(min-width: 768px) 25vw, 45vw"
                  className="pointer-events-none h-auto w-full select-none"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
