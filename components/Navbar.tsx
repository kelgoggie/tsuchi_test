"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { navItems } from "./navItems"

function isActive(href: string, pathname: string) {
  if (href.startsWith("#")) return false
  if (href === "/workshops" && pathname.startsWith("/book")) return true // booking is part of workshops
  return pathname === href || pathname.startsWith(href + "/")
}

export default function Navbar() {
  const pathname = usePathname()
  // The phone menu is "open" only for the page it was opened on, so it closes by
  // itself after navigating.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === pathname
  const setOpen = (v: boolean) => setOpenedAt(v ? pathname : null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenedAt(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <nav className="sticky top-0 z-50 bg-paper">
      {/* desktop: links across the top */}
      <div className="site-container hidden items-center justify-between gap-x-4 py-2 text-sm md:flex md:px-12">
        {navItems.map((item) => {
          const active = isActive(item.href, pathname)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`border-b-2 py-2 text-foreground transition hover:opacity-70 ${
                active ? "border-olive" : "border-transparent"
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </div>

      {/* phone: menu button that opens a sidebar */}
      <div className="flex items-center px-4 py-2 md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="-ml-2 flex h-10 w-10 items-center justify-center text-foreground"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      <div className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute inset-y-0 left-0 flex w-64 max-w-[80%] flex-col bg-paper px-6 pb-8 pt-4 shadow-xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="-ml-2 mb-4 flex h-10 w-10 items-center justify-center text-foreground"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href, pathname)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className={`block border-l-2 py-3 pl-4 text-base text-foreground transition hover:opacity-70 ${
                      active ? "border-olive" : "border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </aside>
      </div>
    </nav>
  )
}
