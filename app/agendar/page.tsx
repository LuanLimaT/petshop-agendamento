import type { Metadata } from "next"
import { Suspense } from "react"
import { DemoBanner, SiteFooter, SiteHeader } from "@/components/chrome"
import BookingFlow from "@/components/booking-flow"

export const metadata: Metadata = {
  title: "Agendar horário | Pelúcia Banho & Tosa",
}

export default function AgendarPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner />
      <SiteHeader minimal />
      <main className="flex-1">
        <Suspense>
          <BookingFlow />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  )
}
