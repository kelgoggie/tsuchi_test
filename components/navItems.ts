export type NavItem = { href: string; label: string }

export const navItems: NavItem[] = [
  { href: "/home", label: "home" },
  { href: "/studio", label: "our studio" },
  { href: "/faqs", label: "FAQs" },
  { href: "/events", label: "events & studio use" },
  { href: "/workshops", label: "workshops" },
  // every page ends with the contact section
  { href: "#contact", label: "contact us" },
]
