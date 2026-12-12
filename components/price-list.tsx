"use client"

import { useState } from "react"
import Link from "next/link"
import { Clock } from "lucide-react"
import { services, sizes, type Size } from "@/lib/data"
import { formatMoney } from "@/lib/format"

export default function PriceList() {
  const [size, setSize] = useState<Size>("P")

  return (
    <div>
      <div className="inline-flex rounded-full border border-line bg-white p-1" role="group" aria-label="Porte do pet">
        {sizes.map((option) => (
          <button
            key={option.id}
            onClick={() => setSize(option.id)}
            aria-pressed={size === option.id}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              size === option.id ? "bg-ink text-white" : "text-soft hover:text-ink"
            }`}
          >
            {option.label} <span className="hidden font-medium opacity-70 sm:inline">· {option.hint}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.id} className="card flex flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold">{service.name}</h3>
              <p className="shrink-0 font-display text-2xl font-bold text-coral">{formatMoney(service.prices[size])}</p>
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-soft">{service.description}</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-soft">
                <Clock size={14} /> cerca de {service.minutes} min
              </span>
              <Link href={`/agendar?servico=${service.id}&porte=${size}`} className="text-sm font-bold text-coral hover:underline">
                Agendar →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
