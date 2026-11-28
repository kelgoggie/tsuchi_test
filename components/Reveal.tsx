"use client"

import { useEffect, useRef, useState } from "react"

type Phase = "below" | "in" | "above"

// Eases its children in as they scroll into view, and eases them back out
// (drifting up or down) as they leave, so scrolling either way feels connected.
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  /** ms, for staggering siblings */
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>("below")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // from now on, un-revealed content is hidden (see globals.css)
    document.documentElement.classList.add("reveal-ready")
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPhase("in")
        else setPhase(entry.boundingClientRect.top < 0 ? "above" : "below")
      },
      // the observed area is a little smaller than the screen so things start
      // fading while still partly visible, instead of after they've gone
      { threshold: 0.1, rootMargin: "-10% 0px -6% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${phase === "in" ? "reveal-in" : ""} ${phase === "above" ? "reveal-above" : ""} ${className}`}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  )
}
