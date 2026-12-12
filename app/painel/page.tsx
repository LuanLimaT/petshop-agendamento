import type { Metadata } from "next"
import { DemoBanner, SiteHeader } from "@/components/chrome"
import Dashboard from "@/components/dashboard"

export const metadata: Metadata = {
  title: "Painel do petshop | Pelúcia Banho & Tosa",
}

export default function PainelPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fbf4ea]">
      <DemoBanner />
      <SiteHeader minimal />
      <main className="flex-1">
        <Dashboard />
      </main>
    </div>
  )
}
