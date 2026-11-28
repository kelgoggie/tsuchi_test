import Image from "next/image"
import Link from "next/link"
import Reveal from "@/components/Reveal"
import FloatingPieces, { type Floater } from "@/components/FloatingPieces"

const R = "/images/rebrand/"

const WORKSHOPS = [
  { label: "handbuilding", img: `${R}character%20handbuilding.PNG` },
  { label: "wheel throwing", img: `${R}character%20wheel%20throwing.PNG` },
  { label: "ceramic painting", img: `${R}character%20ceramic%20painting.PNG` },
  { label: "rug tufting", img: `${R}character%20rug%20tufting.PNG` },
]

// Cut-outs scattered in two loose rows. left/top are % of the box, size is % of the
// box width, rot in degrees. Add more by dropping a PNG in floating/ and appending here.
const FLOATERS: Floater[] = [
  { src: `${R}floating/2.png`, alt: "A speckled stoneware tumbler", left: 4, top: -4, size: 21, rot: 6, hideMobile: true },
  { src: `${R}floating/4.png`, alt: "A hand-painted dish with a yellow duck", left: 27, top: 4, size: 22, rot: 10, hideMobile: true },
  { src: `${R}floating/6.png`, alt: "A wavy dish with yellow brush strokes", left: 51, top: -6, size: 20, rot: -12 },
  { src: `${R}floating/8.png`, alt: "A dish with a little green frog", left: 74, top: 2, size: 23, rot: -5, hideMobile: true },
  { src: `${R}floating/1.png`, alt: "A glazed cup with a spiral handle", left: 0, top: 42, size: 23, rot: -8 },
  { src: `${R}floating/3.png`, alt: "A dark glazed bowl with raised dots", left: 20, top: 36, size: 20, rot: -4 },
  { src: `${R}floating/9.png`, alt: "A mug painted with little suns", left: 39, top: 46, size: 21, rot: 8 },
  { src: `${R}floating/5.png`, alt: "A bowl painted with hills and sheep", left: 58, top: 38, size: 21, rot: -6 },
  { src: `${R}floating/7.png`, alt: "A tulip-painted bowl", left: 78, top: 44, size: 20, rot: 7 },
]

// Phones only: three of the pieces (bowl, tumbler, sun mug) sit in a strip above "about us".
const STRIP: Floater[] = [
  { src: `${R}floating/3.png`, alt: "A dark glazed bowl with raised dots", left: 0, top: -3, size: 38, rot: -4 },
  { src: `${R}floating/2.png`, alt: "A speckled stoneware tumbler", left: 31, top: 5, size: 38, rot: 6 },
  { src: `${R}floating/9.png`, alt: "A mug painted with little suns", left: 62, top: -4, size: 38, rot: 8 },
]

export default function HomePage() {
  return (
    <>
      {/* welcome banner */}
      <Reveal>
      <section className="site-container relative mt-3 flex h-52 flex-col items-center justify-center overflow-hidden px-4 text-center text-white sm:h-56 md:aspect-[4.5/1] md:h-auto">
        <Image
          src={`${R}web/welcome%20to%20our%20studio%20background.jpg`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-olive/60" />
        <div className="relative">
          <h2 className="font-script text-3xl leading-tight drop-shadow sm:text-4xl">welcome to our studio!</h2>
          <p className="mt-3 text-sm md:mt-1">J Bldg., Pavia, Iloilo</p>
          <Link
            href="/studio"
            className="btn-shake mt-4 inline-block bg-white px-12 py-2 text-sm text-foreground shadow-md transition hover:opacity-90"
          >
            show me around ★
          </Link>
        </div>
      </section>
      </Reveal>

      {/* about us: same edges as the banner above */}
      <section className="site-container mt-6 md:mt-8">
        <div className="flex flex-col gap-6 md:grid md:grid-cols-[17rem_1fr] md:items-center md:gap-10">
          <FloatingPieces items={STRIP} plain boxClassName="-mb-6 aspect-[16/6] md:hidden" />
          <Reveal>
          <div>
            <h2 className="mb-6 text-center font-script text-3xl leading-tight md:text-left md:text-4xl">about us</h2>
            <div className="max-w-md space-y-3 px-5 text-justify text-sm leading-snug md:max-w-[9.7rem] md:px-0">
              <p>Tsuchi is an independent multidisciplinary arts studio rooted in nature.</p>
              <p>Perfection is not the pursuit, but connection.</p>
              <p>A quiet reverence for what is slightly off, slightly worn, and deeply felt.</p>
            </div>
          </div>
          </Reveal>
          {/* cut-out pieces you can drag and throw; edit FLOATERS above to add more */}
          <Reveal delay={150} className="hidden md:block">
            <FloatingPieces items={FLOATERS} />
          </Reveal>
        </div>
      </section>

      <main className="site-container">
      {/* studio workshops */}
      <section className="pb-28 pt-8 md:pb-40 md:pt-10">
        <Reveal>
          <h2 className="text-center font-script text-3xl leading-tight md:text-4xl">studio workshops</h2>
        </Reveal>
        <ul className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-x-4 gap-y-8 sm:max-w-none md:mx-auto md:max-w-[82%] md:grid-cols-4 md:gap-x-6">
          {WORKSHOPS.map((w, i) => (
            <li key={w.label}>
              <Reveal delay={i * 120}>
              <Link href="/workshops" className="group flex flex-col items-center gap-4 transition hover:-translate-y-1">
                <Image src={w.img} alt={w.label} width={400} height={500} sizes="(min-width: 768px) 240px, 45vw" className="h-auto w-full" />
                <span className="whitespace-nowrap font-script text-lg text-olive md:text-xl">{w.label}</span>
              </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-16 text-center">
          <Link
            href="/workshops"
            className="btn-shake inline-block bg-olive px-12 py-3 text-base text-white shadow-md transition hover:opacity-90"
          >
            explore our workshops ✧
          </Link>
        </Reveal>
      </section>
    </main>
    </>
  )
}
