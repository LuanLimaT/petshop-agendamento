"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ArrowLeft, CalendarCheck, Check, ChevronRight } from "lucide-react"
import { SLOT_CAPACITY, getService, services, sizes, type Appointment, type Size, type Species } from "@/lib/data"
import {
  addDays,
  capitalizeFirst,
  formatLongDate,
  formatMoney,
  formatShortDate,
  formatWeekday,
  isPastSlot,
  maskPhone,
  slotsFor,
  toISODate,
} from "@/lib/format"
import { addAppointment, useDemoStore } from "@/lib/store"

const STEP_LABELS = ["Serviço", "Horário", "Seus dados", "Pronto"]

function confirmationMessage(appointment: Appointment) {
  const service = getService(appointment.serviceId)
  const first = appointment.tutorName.split(" ")[0]
  return `Oi, ${first}! 🐾 O horário do ${appointment.petName} está confirmado: ${service.name}, ${formatLongDate(appointment.date)} às ${appointment.time}. Um dia antes a gente te lembra por aqui. Até lá!`
}

export default function BookingFlow() {
  const params = useSearchParams()
  const { appointments, ready } = useDemoStore()

  const initialService = services.some((s) => s.id === params.get("servico")) ? params.get("servico")! : ""
  const initialSize = (["P", "M", "G"] as const).find((s) => s === params.get("porte")) ?? "P"

  const [step, setStep] = useState(0)
  const [serviceId, setServiceId] = useState(initialService)
  const [size, setSize] = useState<Size>(initialSize)
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [form, setForm] = useState({ petName: "", species: "Cão" as Species, breed: "", tutorName: "", phone: "", notes: "" })
  const [created, setCreated] = useState<Appointment | null>(null)

  const days = useMemo(() => {
    const list: string[] = []
    for (let offset = 0; list.length < 12 && offset < 20; offset++) {
      const iso = toISODate(addDays(new Date(), offset))
      if (slotsFor(iso).length) list.push(iso)
    }
    return list
  }, [])

  const taken = useMemo(() => {
    const count = new Map<string, number>()
    appointments
      .filter((item) => item.date === date && item.status !== "cancelado")
      .forEach((item) => count.set(item.time, (count.get(item.time) ?? 0) + 1))
    return count
  }, [appointments, date])

  const service = serviceId ? getService(serviceId) : null
  const formValid =
    form.petName.trim() && form.tutorName.trim() && form.phone.replace(/\D/g, "").length >= 10

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!formValid || !serviceId) return
    setCreated(addAppointment({ ...form, serviceId, size, date, time }))
    setStep(3)
  }

  const restart = () => {
    setStep(0)
    setServiceId("")
    setDate("")
    setTime("")
    setForm({ petName: "", species: "Cão", breed: "", tutorName: "", phone: "", notes: "" })
    setCreated(null)
  }

  return (
    <div className="wrap max-w-3xl py-10 md:py-14">
      {step < 3 && (
        <>
          <h1 className="text-3xl font-bold md:text-4xl">Agendar horário</h1>
          <ol className="mt-6 flex items-center gap-2 text-xs font-bold sm:text-sm" aria-label="Etapas">
            {STEP_LABELS.slice(0, 3).map((label, index) => (
              <li key={label} className="flex items-center gap-2">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                    index < step ? "bg-teal text-white" : index === step ? "bg-coral text-white" : "bg-sand text-soft"
                  }`}
                >
                  {index < step ? <Check size={14} /> : index + 1}
                </span>
                <span className={index === step ? "text-ink" : "text-soft"}>{label}</span>
                {index < 2 && <ChevronRight size={16} className="text-soft/50" />}
              </li>
            ))}
          </ol>
        </>
      )}

      {/* Etapa 1: serviço e porte */}
      {step === 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold">Qual o porte do seu pet?</h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {sizes.map((option) => (
              <button
                key={option.id}
                onClick={() => setSize(option.id)}
                aria-pressed={size === option.id}
                className={`rounded-2xl border-2 p-4 text-left transition ${
                  size === option.id ? "border-coral bg-white" : "border-line bg-white/60 hover:border-coral/40"
                }`}
              >
                <span className="block font-display text-lg font-semibold">{option.label}</span>
                <span className="text-xs text-soft">{option.hint}</span>
              </button>
            ))}
          </div>

          <h2 className="mt-10 text-xl font-semibold">Qual serviço?</h2>
          <div className="mt-4 grid gap-3">
            {services.map((item) => (
              <button
                key={item.id}
                onClick={() => setServiceId(item.id)}
                aria-pressed={serviceId === item.id}
                className={`flex items-center justify-between gap-4 rounded-2xl border-2 bg-white p-5 text-left transition ${
                  serviceId === item.id ? "border-coral" : "border-line hover:border-coral/40"
                }`}
              >
                <span>
                  <span className="block font-display text-lg font-semibold">{item.name}</span>
                  <span className="mt-0.5 block text-sm text-soft">{item.description}</span>
                </span>
                <span className="shrink-0 font-display text-xl font-bold text-coral">{formatMoney(item.prices[size])}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button className="btn-primary px-8" disabled={!serviceId} onClick={() => setStep(1)}>
              Escolher horário
            </button>
          </div>
        </section>
      )}

      {/* Etapa 2: data e horário */}
      {step === 1 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold">Escolha o dia</h2>
          <div className="-mx-5 mt-4 flex gap-2.5 overflow-x-auto px-5 pb-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => {
                  setDate(day)
                  setTime("")
                }}
                aria-pressed={date === day}
                className={`flex w-[72px] shrink-0 flex-col items-center rounded-2xl border-2 py-3 transition ${
                  date === day ? "border-coral bg-coral text-white" : "border-line bg-white hover:border-coral/40"
                }`}
              >
                <span className="text-xs font-bold uppercase opacity-80">{formatWeekday(day)}</span>
                <span className="font-display text-xl font-semibold">{formatShortDate(day)}</span>
              </button>
            ))}
          </div>

          {date && (
            <>
              <h2 className="mt-8 text-xl font-semibold">Horários livres em {formatLongDate(date)}</h2>
              {!ready ? (
                <p className="mt-4 text-sm text-soft">Carregando horários…</p>
              ) : (
                <div className="mt-4 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
                  {slotsFor(date).map((slot) => {
                    const full = (taken.get(slot) ?? 0) >= SLOT_CAPACITY
                    const unavailable = full || isPastSlot(date, slot)
                    return (
                      <button
                        key={slot}
                        disabled={unavailable}
                        onClick={() => setTime(slot)}
                        aria-pressed={time === slot}
                        className={`rounded-xl border-2 py-2.5 text-sm font-bold transition ${
                          time === slot
                            ? "border-coral bg-coral text-white"
                            : unavailable
                              ? "cursor-not-allowed border-transparent bg-sand/60 text-soft/40 line-through"
                              : "border-line bg-white hover:border-coral/40"
                        }`}
                      >
                        {slot}
                      </button>
                    )
                  })}
                </div>
              )}
            </>
          )}

          <div className="mt-8 flex justify-between">
            <button className="btn-ghost" onClick={() => setStep(0)}>
              <ArrowLeft size={16} /> Voltar
            </button>
            <button className="btn-primary px-8" disabled={!date || !time} onClick={() => setStep(2)}>
              Continuar
            </button>
          </div>
        </section>
      )}

      {/* Etapa 3: dados */}
      {step === 2 && service && (
        <form className="mt-8" onSubmit={submit}>
          <div className="card mb-8 flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="font-display text-lg font-semibold">
                {service.name} · porte {sizes.find((s) => s.id === size)?.label.toLowerCase()}
              </p>
              <p className="text-sm text-soft">
                {capitalizeFirst(formatLongDate(date))} às {time}
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-coral">{formatMoney(service.prices[size])}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="petName" className="label">
                Nome do pet
              </label>
              <input id="petName" required className="input" placeholder="Ex.: Thor" value={form.petName} onChange={(e) => setForm({ ...form, petName: e.target.value })} />
            </div>
            <div>
              <span className="label">Espécie</span>
              <div className="grid grid-cols-2 gap-2">
                {(["Cão", "Gato"] as const).map((species) => (
                  <button
                    type="button"
                    key={species}
                    onClick={() => setForm({ ...form, species })}
                    aria-pressed={form.species === species}
                    className={`rounded-2xl border-2 py-3 text-sm font-bold ${
                      form.species === species ? "border-coral bg-white text-coral" : "border-line bg-white"
                    }`}
                  >
                    {species === "Cão" ? "🐶 Cão" : "🐱 Gato"}
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="breed" className="label">
                Raça <span className="font-normal text-soft">(opcional)</span>
              </label>
              <input id="breed" className="input" placeholder="Ex.: Shih Tzu" value={form.breed} onChange={(e) => setForm({ ...form, breed: e.target.value })} />
            </div>
            <div>
              <label htmlFor="tutorName" className="label">
                Seu nome
              </label>
              <input id="tutorName" required className="input" placeholder="Como podemos te chamar?" value={form.tutorName} onChange={(e) => setForm({ ...form, tutorName: e.target.value })} />
            </div>
            <div>
              <label htmlFor="phone" className="label">
                WhatsApp
              </label>
              <input
                id="phone"
                required
                inputMode="tel"
                className="input"
                placeholder="(63) 99999-9999"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: maskPhone(e.target.value) })}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="label">
                Observações <span className="font-normal text-soft">(opcional)</span>
              </label>
              <textarea id="notes" rows={3} className="input" placeholder="Alergias, comportamento, estilo de tosa…" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
          </div>
          <p className="mt-4 text-xs text-soft">Demonstração: os dados ficam salvos só neste navegador e não são enviados para ninguém.</p>

          <div className="mt-8 flex justify-between">
            <button type="button" className="btn-ghost" onClick={() => setStep(1)}>
              <ArrowLeft size={16} /> Voltar
            </button>
            <button type="submit" className="btn-primary px-8" disabled={!formValid}>
              Confirmar agendamento
            </button>
          </div>
        </form>
      )}

      {/* Etapa 4: confirmação */}
      {step === 3 && created && (
        <section className="text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint text-teal">
            <CalendarCheck size={38} />
          </span>
          <h1 className="mt-6 text-3xl font-bold md:text-4xl">Agendamento confirmado!</h1>
          <p className="mt-3 text-soft">
            {created.petName} está marcado para <span className="font-bold text-ink">{formatLongDate(created.date)}</span> às{" "}
            <span className="font-bold text-ink">{created.time}</span>.
          </p>

          <div className="mx-auto mt-8 max-w-md text-left">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-soft">Mensagem que o tutor recebe no WhatsApp</p>
            <div className="rounded-3xl rounded-tl-md bg-[#e7f8df] p-5 text-sm leading-relaxed shadow-sm">{confirmationMessage(created)}</div>
          </div>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/painel" className="btn-primary px-8">
              Ver no painel do petshop
            </Link>
            <button className="btn-ghost" onClick={restart}>
              Fazer outro agendamento
            </button>
          </div>
        </section>
      )}
    </div>
  )
}
