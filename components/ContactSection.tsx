import Reveal from "./Reveal"

const EMAIL = "studiotsuchi76@gmail.com"

const LINKS = [
  {
    label: "Instagram",
    tooltip: "tsuchi.studio on Instagram",
    href: "https://instagram.com/tsuchi.studio",
    icon: "/assets/ant-design_instagram-filled.svg",
  },
  {
    label: "Facebook",
    tooltip: "Tsuchi Studio on Facebook",
    href: "https://facebook.com/profile.php?id=61591392980721",
    icon: "/assets/akar-icons_facebook-fill.svg",
  },
  {
    label: "Email",
    tooltip: EMAIL,
    // opens a Gmail compose tab with the studio address prefilled
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
    icon: "/assets/dashicons_email.svg",
  },
  {
    label: "Phone",
    tooltip: "+63 939 263 3855",
    href: "tel:+639392633855",
    icon: "/assets/ant-design_phone-filled.svg",
  },
]

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16 bg-olive px-4 pb-4 pt-10 text-center text-white sm:px-6 md:px-12 md:pt-12">
      <Reveal>
      <h2 className="font-script text-2xl leading-tight md:text-3xl">get in touch!</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed">
        For more inquiries, collaborations, and event space bookings, contact us via:
      </p>
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={l.label}
            className="btn-shake group relative flex h-11 items-center justify-center rounded-full bg-white/35 shadow-[0_4px_6px_rgba(0,0,0,0.2)] transition hover:bg-white/50 sm:h-14"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.icon} alt="" className="h-5 w-5" />
            <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 max-md:hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {l.tooltip}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
