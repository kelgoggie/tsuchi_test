import Link from "next/link"
import WorkshopGrid from "@/components/WorkshopGrid"
import { WORKSHOPS } from "@/lib/workshops"
import { capacityFor, getCapacities } from "@/lib/booking"

export const dynamic = "force-dynamic"

export default async function WorkshopsPage() {
  const caps = await getCapacities()

  return (
    <>
        <main className="flex-1 px-4 pb-12 pt-8 sm:px-6 md:px-12 md:pt-10 xl:px-20 2xl:px-32">
          <h1 className="mb-2 text-center font-script text-3xl leading-tight md:text-4xl">❀ studio workshops ❀</h1>
          <p className="mx-auto mb-10 max-w-md text-center text-sm leading-relaxed text-muted">
            Pick a class to see the details and book a session.
          </p>

          <WorkshopGrid
            items={WORKSHOPS.map((w) => ({ workshop: w, capacity: capacityFor(caps, w.workshopId) }))}
          />

        </main>
    </>
  )
}
