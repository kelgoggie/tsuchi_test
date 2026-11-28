import Image from "next/image"
import Link from "next/link"
import Reveal from "@/components/Reveal"
import StarField from "@/components/StarField"

export const metadata = { title: "Inside the studio · Tsuchi Studio" }

const IMG = "/images/rebrand/web/inside%20the%20studio%20"
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Tsuchi+Studio+Pavia+Iloilo"

// Body text: 14px dark green on phones; 16px then 20px #627B7D as the screen grows.
const BODY = "text-justify text-sm leading-snug text-muted hyphens-auto md:text-base md:text-[#627B7D] lg:text-lg"

// **double asterisks** mark the words worth highlighting
function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

// Slightly smaller, for the three cards.
const CARD_BODY = "text-justify text-sm leading-snug text-muted hyphens-auto md:text-[#627B7D] lg:text-[15px]"

function Paragraphs({
  items,
  className = "",
  body = BODY,
}: {
  items: string[]
  className?: string
  body?: string
}) {
  return (
    <div className={`space-y-3 ${body} ${className}`}>
      {items.map((t) => (
        <p key={t}>
          <Highlighted text={t} />
        </p>
      ))}
    </div>
  )
}

function Spacer({ className = "h-6 md:h-8" }: { className?: string }) {
  return <div className={className} aria-hidden />
}

const CARDS: { img: string; alt: string; pos: string; text: string[] }[] = [
  {
    img: `${IMG}02.jpg`,
    alt: "Hands shaping a bowl on the pottery wheel",
    pos: "object-center",
    text: [
      "**Right upfront:** two pottery wheels facing the windows for some good, natural lighting.",
      "Away from the hustle and bustle of everyday life, you can focus entirely on the process of creating something new at the wheel.",
    ],
  },
  {
    img: `${IMG}04.jpg`,
    alt: "A student rug tufting at a frame",
    pos: "object-[42%_50%]",
    text: [
      "If you're feeling a little more adventurous and would like to try **rug tufting**, our studio has two tufting guns, two different frame sizes, and a wide selection of yarn available for you to choose from.",
    ],
  },
  {
    img: `${IMG}03.jpg`,
    alt: "Bisque-fired cups, one carved with fern leaves",
    pos: "object-center",
    text: [
      "Hidden away at the **back of the studio** is where half the magic happens - our kilns are constantly at work cooking up new pieces from our students and in-house artists.",
    ],
  },
]

export default function StudioPage() {
  return (
    <div className="site-container pb-28 pt-3 md:pb-40 md:pt-4">
      {/* heading above the photo on desktop; on phones the photo comes first */}
      <div className="flex flex-col">
        <h1 className="order-2 mt-6 font-script text-3xl leading-tight md:order-1 md:mb-6 md:mt-0 md:text-4xl">
          inside the studio
        </h1>

        {/* main photo: same size as the welcome card on the home page, softly rounded */}
        <div className="relative order-1 h-52 overflow-hidden rounded-xl bg-cream sm:h-56 md:order-2 md:aspect-[4.5/1] md:h-auto">
          <Image
            src={`${IMG}01.jpg`}
            alt="A workshop in session around the long wooden table"
            fill
            priority
            sizes="(min-width: 1024px) 1152px, 100vw"
            className="object-cover object-[50%_50%]"
          />
          {/* drifting stars, like snowflakes in a snow globe */}
          <StarField />
        </div>
      </div>

      <hr className="mx-auto my-6 w-1/3 min-w-40 max-w-xs border-divider md:my-8" />

      {/* three cards: photo over text */}
      <Reveal>
        <div className="grid gap-4 md:grid-cols-3 md:gap-3">
          {CARDS.map((c) => (
            <article key={c.img} className="flex flex-col bg-parchment shadow-md lg:aspect-[0.52/1] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[0.8/1]">
                <Image
                  src={c.img}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className={`object-cover ${c.pos}`}
                />
              </div>
              <Paragraphs
                items={c.text}
                body={CARD_BODY}
                className="flex-1 pb-9 pl-8 pr-9 pt-7 lg:pb-11 lg:pl-11 lg:pr-12 lg:pt-9"
              />
            </article>
          ))}
        </div>
      </Reveal>

      <Spacer className="h-8 md:h-12" />

      {/* shelves: text beside two photos */}
      <Reveal>
        <div className="grid grid-cols-2 items-center gap-3 md:grid-cols-3">
          <Paragraphs
            items={[
              "Our shelves are home to a variety of glazes, acrylic yarn, and an ever-changing rotation of student-made pieces waiting to be glazed, fired, or picked up by their owners.",
            ]}
            className="col-span-2 px-5 pb-2 md:col-span-1 md:px-6 md:pb-0 lg:px-10"
          />
          <div className="relative aspect-[0.9/1] overflow-hidden shadow-md">
            <Image
              src={`${IMG}05.jpg`}
              alt="Glazed student-made mugs resting on stones"
              fill
              sizes="(min-width: 768px) 380px, 50vw"
              className="object-cover object-[50%_84%]"
            />
          </div>
          <div className="relative aspect-[0.9/1] overflow-hidden shadow-md">
            <Image
              src="/images/rebrand/web/shelves-2.jpg"
              alt="Glazed and handmade mugs among green leaves"
              fill
              sizes="(min-width: 768px) 380px, 50vw"
              className="object-cover object-[50%_58%]"
            />
          </div>
        </div>
      </Reveal>

      <Spacer className="h-8 md:h-12" />

      {/* matcha club card */}
      <Reveal>
        <div className="grid bg-parchment shadow-md md:aspect-[2.3/1] md:grid-cols-[2fr_3fr]">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
            <Image
              src="/images/rebrand/web/matcha-club.jpg"
              alt="Matcha being poured from a handmade pitcher into a speckled mug"
              fill
              sizes="(min-width: 768px) 470px, 100vw"
              className="object-cover object-[50%_42%]"
            />
          </div>
          <div className="flex flex-col justify-center gap-5 p-6 md:p-10 lg:px-16">
            <h2 className="font-script text-3xl leading-tight md:text-4xl">tsuchi matcha club</h2>
            <Paragraphs
              items={[
                "Craving something sweet during your class?",
                "Check out the matcha bar inside our studio for something made just for you.",
              ]}
            />
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-20 flex flex-col items-center text-center md:mt-28">
        <Image
          src="/images/rebrand/web/hero-01.png"
          alt="Tsuchi's smiling mascot"
          width={700}
          height={568}
          sizes="160px"
          className="h-auto w-24 cursor-pointer transition-transform duration-300 ease-out hover:-rotate-6 hover:scale-110 md:w-32"
        />
        <p className="mb-10 mt-1 font-script text-3xl leading-none md:text-4xl">see you soon!</p>
        <Link
          href="/workshops"
          className="btn-shake mb-3 w-[20rem] max-w-full bg-olive px-12 py-3 text-center text-base text-white shadow-md transition hover:opacity-90"
        >
          Book a Workshop
        </Link>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shake w-[20rem] max-w-full bg-olive px-12 py-3 text-center text-base text-white shadow-md transition hover:opacity-90"
        >
          Open Google Maps
        </a>
      </Reveal>
    </div>
  )
}
