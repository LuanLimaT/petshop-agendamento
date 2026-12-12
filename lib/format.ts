import { OPEN_HOURS } from "./data"

export function toISODate(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

export function fromISODate(value: string) {
  const [y, m, d] = value.split("-").map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(date: Date, days: number) {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

export function todayISO() {
  return toISODate(new Date())
}

const weekday = new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
const longDate = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" })

export function formatWeekday(value: string) {
  return weekday.format(fromISODate(value)).replace(".", "")
}

/** Ex.: "segunda-feira, 14 de dezembro". Use `capitalizeFirst` no começo de frase. */
export function formatLongDate(value: string) {
  return longDate.format(fromISODate(value))
}

export function capitalizeFirst(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function formatShortDate(value: string) {
  const date = fromISODate(value)
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`
}

export function formatMoney(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function daysBetween(from: string, to: string) {
  return Math.round((fromISODate(to).getTime() - fromISODate(from).getTime()) / 86_400_000)
}

/** Horários de início a cada 30 minutos dentro do expediente do dia. */
export function slotsFor(value: string) {
  const hours = OPEN_HOURS[fromISODate(value).getDay()]
  if (!hours) return []
  const [open, close] = hours
  const slots: string[] = []
  for (let minutes = open * 60; minutes < close * 60; minutes += 30) {
    slots.push(`${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`)
  }
  return slots
}

export function isPastSlot(date: string, time: string) {
  const [h, m] = time.split(":").map(Number)
  const slot = fromISODate(date)
  slot.setHours(h, m, 0, 0)
  return slot.getTime() < Date.now()
}

export function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11)
  if (digits.length <= 2) return digits
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}
