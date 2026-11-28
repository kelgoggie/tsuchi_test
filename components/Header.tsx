"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"

// Tall on the landing page, compact everywhere else. Lives in the shared site
// layout, so it animates between the two instead of remounting.
export default function Header() {
  const compact = usePathname() !== "/home"

  return (
    <header
      className={`relative w-full overflow-hidden bg-olive transition-[height] duration-500 ease-out ${
        compact ? "h-24 sm:h-28 md:h-32" : "h-40 sm:h-44 md:h-52"
      }`}
    >
      <Image
        src="/images/rebrand/web/cover%20photo.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* teal filter */}
      <div className="absolute inset-0 bg-olive/80" />

      <div className="site-container relative h-full">
        <div className="flex h-full items-center gap-3 sm:gap-5">
          <Image
            src="/assets/tsuchi-icon.png"
            alt=""
            width={180}
            height={180}
            className={`invert drop-shadow-[0_3px_3px_rgba(0,0,0,0.3)] transition-all duration-500 ${
              compact ? "h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12" : "h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16"
            }`}
          />
          <h1
            className={`font-script text-white drop-shadow-[0_3px_3px_rgba(0,0,0,0.3)] transition-all duration-500 ${
              compact ? "text-3xl sm:text-4xl md:text-5xl" : "text-5xl sm:text-6xl"
            }`}
          >
            tsuchi
          </h1>
        </div>
        <span className="absolute bottom-3 right-0 text-xs text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)] sm:bottom-4 sm:text-sm">
          earthen reverie | 2026
        </span>
      </div>
    </header>
  )
}
