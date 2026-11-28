import Image from "next/image"

// Continues the teal contact section (no seam between them).
export default function Footer() {
  return (
    <footer className="bg-olive px-6 pb-6 pt-6 text-white md:px-12">
      <div className="flex items-end gap-3">
        <Image src="/assets/tsuchi-icon.png" alt="" width={32} height={32} className="h-8 w-8 invert" />
        <div>
          <p className="font-script text-3xl leading-none">tsuchi</p>
          <p className="mt-2 text-xs text-white/90">Multidisciplinary art studio | 2026</p>
        </div>
      </div>
    </footer>
  )
}
