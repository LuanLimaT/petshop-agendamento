"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  PawPrint,
  RotateCcw,
  Scissors,
  Sparkles,
  Syringe,
  X,
} from "lucide-react"
import MessageModal from "./message-modal"
import { getService, priceOf, sizes, type Appointment, type PetReminder, type Status } from "@/lib/data"
import { addDays, capitalizeFirst, daysBetween, formatLongDate, formatMoney, formatShortDate, fromISODate, slotsFor, toISODate, todayISO } from "@/lib/format"
import { resetDemo, updateStatus, useDemoStore } from "@/lib/store"

const STATUS: Record<Status, { label: string; className: string }> = {
  agendado: { label: "Agendado", className: "bg-sky text-[#2d5bb8]" },
  "em-atendimento": { label: "Em atendimento", className: "bg-butter text-[#8a6100]" },
  pronto: { label: "Pronto para buscar", className: "bg-mint text-teal" },
  entregue: { label: "Entregue", className: "bg-sand text-soft" },
  cancelado: { label: "Cancelado", className: "bg-[#fde4e1] text-[#b4372a]" },
}

const NEXT_STEP: Partial<Record<Status, { to: Status; label: string }>> = {
  agendado: { to: "em-atendimento", label: "Iniciar atendimento" },
  "em-atendimento": { to: "pronto", label: "Marcar como pronto" },
  pronto: { to: "entregue", label: "Marcar como entregue" },
}

const BATH_INTERVAL = 15

type Message = { title: string; recipient: string; message: string }

function greeting() {
  const hour = new Date().getHours()
  return hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite"
}

function firstName(name: string) {
  return name.split(" ")[0]
}

export default function Dashboard() {
  const { appointments, reminders, ready } = useDemoStore()
  const [tab, setTab] = useState<"agenda" | "lembretes">("agenda")
  const [date, setDate] = useState(todayISO)
  const [message, setMessage] = useState<Message | null>(null)

  const dayList = useMemo(
    () => appointments.filter((item) => item.date === date).sort((a, b) => a.time.localeCompare(b.time)),
    [appointments, date],
  )

  const active = dayList.filter((item) => item.status !== "cancelado")
  const stats = [
    { icon: CalendarDays, label: "Agendamentos", value: String(active.length) },
    { icon: Scissors, label: "Em atendimento", value: String(active.filter((i) => i.status === "em-atendimento").length) },
    { icon: Sparkles, label: "Prontos", value: String(active.filter((i) => i.status === "pronto").length) },
    { icon: CircleDollarSign, label: "Faturamento previsto", value: formatMoney(active.reduce((sum, i) => sum + priceOf(i), 0)) },
  ]

  const today = todayISO()
  const reminderRows = useMemo(
    () =>
      reminders
        .map((pet) => {
          const bathAge = daysBetween(pet.lastBath, today)
          const vaccineIn = daysBetween(today, pet.vaccineDue)
          return { pet, bathDue: bathAge >= BATH_INTERVAL, bathAge, vaccineSoon: vaccineIn <= 15, vaccineIn }
        })
        .filter((row) => row.bathDue || row.vaccineSoon),
    [reminders, today],
  )

  const notifyReady = (item: Appointment) =>
    setMessage({
      title: "Avisar que o pet está pronto",
      recipient: `${item.tutorName} · ${item.phone}`,
      message: `Oi, ${firstName(item.tutorName)}! 🐾 ${item.petName} já está prontinho e cheiroso esperando por você aqui na Pelúcia. Pode vir buscar quando quiser!`,
    })

  const remind = (pet: PetReminder, kind: "banho" | "vacina") =>
    setMessage({
      title: kind === "banho" ? "Lembrete de banho" : "Lembrete de vacina",
      recipient: `${pet.tutorName} · ${pet.phone}`,
      message:
        kind === "banho"
          ? `Oi, ${firstName(pet.tutorName)}! Já faz ${daysBetween(pet.lastBath, today)} dias desde o último banho do ${pet.petName}. 🛁 Que tal agendar o próximo? É só escolher o horário no nosso site.`
          : `Oi, ${firstName(pet.tutorName)}! A ${pet.vaccineName} do ${pet.petName} vence em ${formatShortDate(pet.vaccineDue)}. 💉 Não esquece de procurar o veterinário para manter a proteção em dia!`,
    })

  const shiftDay = (delta: number) => setDate((current) => toISODate(addDays(fromISODate(current), delta)))

  if (!ready) {
    return <div className="wrap py-20 text-center text-soft">Carregando painel…</div>
  }

  return (
    <div className="wrap py-8 md:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-coral">Painel do petshop</p>
          <h1 className="text-3xl font-bold md:text-4xl">{greeting()}, equipe Pelúcia! 🐾</h1>
        </div>
        <button
          onClick={() => {
            resetDemo()
            setDate(todayISO())
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-soft hover:text-coral"
        >
          <RotateCcw size={15} /> Restaurar dados da demonstração
        </button>
      </div>

      <div className="mt-7 inline-flex rounded-full border border-line bg-white p-1" role="tablist">
        {(
          [
            ["agenda", "Agenda do dia"],
            ["lembretes", `Lembretes (${reminderRows.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-full px-5 py-2 text-sm font-bold transition ${tab === id ? "bg-ink text-white" : "text-soft hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "agenda" && (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={() => shiftDay(-1)} className="btn-ghost h-10 w-10 p-0" aria-label="Dia anterior">
              <ChevronLeft size={18} />
            </button>
            <p className="min-w-[220px] text-center font-display text-lg font-semibold">{capitalizeFirst(formatLongDate(date))}</p>
            <button onClick={() => shiftDay(1)} className="btn-ghost h-10 w-10 p-0" aria-label="Próximo dia">
              <ChevronRight size={18} />
            </button>
            {date !== today && (
              <button onClick={() => setDate(today)} className="text-sm font-bold text-coral hover:underline">
                Voltar para hoje
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card p-5">
                <Icon size={20} className="text-coral" />
                <p className="mt-3 font-display text-2xl font-bold">{value}</p>
                <p className="text-xs font-semibold text-soft">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {dayList.length === 0 && (
              <div className="card p-10 text-center">
                <PawPrint className="mx-auto text-soft/40" size={36} />
                {slotsFor(date).length === 0 ? (
                  <p className="mt-3 font-semibold">Fechado neste dia. Bom descanso, equipe!</p>
                ) : (
                  <>
                    <p className="mt-3 font-semibold">Nenhum agendamento neste dia.</p>
                    <Link href="/agendar" className="mt-2 inline-block text-sm font-bold text-coral hover:underline">
                      Fazer um agendamento de teste
                    </Link>
                  </>
                )}
              </div>
            )}

            {dayList.map((item) => {
              const next = NEXT_STEP[item.status]
              const service = getService(item.serviceId)
              return (
                <article key={item.id} className={`card flex flex-col gap-4 p-5 md:flex-row md:items-center ${item.status === "cancelado" ? "opacity-60" : ""}`}>
                  <div className="flex items-center gap-4 md:w-48">
                    <span className="font-display text-2xl font-bold">{item.time}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-2xl" aria-hidden="true">
                      {item.species === "Gato" ? "🐱" : "🐶"}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-semibold">{item.petName}</h2>
                      {item.breed && <span className="text-sm text-soft">· {item.breed}</span>}
                      <span className={`pill ${STATUS[item.status].className}`}>{STATUS[item.status].label}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-soft">
                      {service.name} · porte {sizes.find((s) => s.id === item.size)?.label.toLowerCase()} · {formatMoney(priceOf(item))}
                    </p>
                    <p className="text-sm text-soft">
                      Tutor: {item.tutorName} · {item.phone}
                    </p>
                    {item.notes && <p className="mt-1 text-sm font-semibold text-[#8a6100]">📝 {item.notes}</p>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 md:justify-end">
                    {item.status === "pronto" && (
                      <button onClick={() => notifyReady(item)} className="btn-ghost border-teal/30 text-teal hover:border-teal hover:text-teal">
                        <Bell size={15} /> Avisar tutor
                      </button>
                    )}
                    {next && (
                      <button onClick={() => updateStatus(item.id, next.to)} className="btn-primary px-5 py-2.5">
                        {next.label}
                      </button>
                    )}
                    {item.status === "agendado" && (
                      <button
                        onClick={() => updateStatus(item.id, "cancelado")}
                        className="rounded-full p-2 text-soft hover:bg-sand hover:text-[#b4372a]"
                        aria-label={`Cancelar agendamento de ${item.petName}`}
                        title="Cancelar"
                      >
                        <X size={18} />
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </>
      )}

      {tab === "lembretes" && (
        <div className="mt-6">
          <p className="text-sm text-soft">
            Pets com banho atrasado (mais de {BATH_INTERVAL} dias) ou vacina vencendo. Um lembrete na hora certa traz o cliente de volta.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {reminderRows.map(({ pet, bathDue, bathAge, vaccineSoon, vaccineIn }) => (
              <article key={pet.id} className="card p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-xl" aria-hidden="true">
                    {pet.species === "Gato" ? "🐱" : "🐶"}
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold leading-tight">{pet.petName}</h2>
                    <p className="text-sm text-soft">Tutor: {pet.tutorName}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {bathDue && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-sky/60 px-4 py-3">
                      <p className="text-sm">
                        🛁 Último banho há <strong>{bathAge} dias</strong>
                      </p>
                      <button onClick={() => remind(pet, "banho")} className="text-sm font-bold text-coral hover:underline">
                        Lembrar
                      </button>
                    </div>
                  )}
                  {vaccineSoon && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-butter/50 px-4 py-3">
                      <p className="flex items-center gap-1.5 text-sm">
                        <Syringe size={15} /> {pet.vaccineName}{" "}
                        <strong>{vaccineIn < 0 ? `vencida há ${-vaccineIn} dias` : `vence em ${vaccineIn} dias`}</strong>
                      </p>
                      <button onClick={() => remind(pet, "vacina")} className="text-sm font-bold text-coral hover:underline">
                        Lembrar
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {message && <MessageModal {...message} onClose={() => setMessage(null)} />}
    </div>
  )
}
