"use client"

import { useSyncExternalStore } from "react"
import { OPEN_HOURS, type Appointment, type PetReminder, type Status } from "./data"
import { addDays, toISODate } from "./format"

const STORAGE_KEY = "pelucia-demo-v1"

type State = {
  appointments: Appointment[]
  reminders: PetReminder[]
}

const EMPTY: State = { appointments: [], reminders: [] }

let cache: State | null = null
const listeners = new Set<() => void>()

function seed(): State {
  const today = new Date()
  const d = (offset: number) => toISODate(addDays(today, offset))

  // Hoje sempre tem agenda (para o painel abrir cheio); os outros dias pulam o domingo, quando o petshop fecha.
  const openDays = [toISODate(today)]
  for (let offset = 1; openDays.length < 3; offset++) {
    const day = addDays(today, offset)
    if (OPEN_HOURS[day.getDay()]) openDays.push(toISODate(day))
  }

  const base: Omit<Appointment, "id" | "date" | "time" | "status">[] = [
    { serviceId: "banho-tosa", size: "P", petName: "Thor", species: "Cão", breed: "Shih Tzu", tutorName: "Ana Paula", phone: "(63) 90000-0001", notes: "Tosa bebê" },
    { serviceId: "banho", size: "G", petName: "Luna", species: "Cão", breed: "Golden Retriever", tutorName: "Carlos Mendes", phone: "(63) 90000-0002", notes: "" },
    { serviceId: "hidratacao", size: "M", petName: "Pipoca", species: "Cão", breed: "Cocker Spaniel", tutorName: "Fernanda Lima", phone: "(63) 90000-0003", notes: "Pele sensível" },
    { serviceId: "banho", size: "P", petName: "Mimi", species: "Gato", breed: "Persa", tutorName: "Juliana Rocha", phone: "(63) 90000-0004", notes: "Fica nervosa com secador" },
    { serviceId: "banho-tosa-higienica", size: "P", petName: "Bento", species: "Cão", breed: "Lhasa Apso", tutorName: "Rafael Souza", phone: "(63) 90000-0005", notes: "" },
    { serviceId: "banho-tosa", size: "M", petName: "Mel", species: "Cão", breed: "Poodle", tutorName: "Patrícia Alves", phone: "(63) 90000-0006", notes: "Laço rosa" },
  ]

  const schedule: { day: number; time: string; status: Status }[] = [
    { day: 0, time: "08:30", status: "entregue" },
    { day: 0, time: "09:30", status: "pronto" },
    { day: 0, time: "10:30", status: "em-atendimento" },
    { day: 0, time: "14:00", status: "agendado" },
    { day: 0, time: "15:30", status: "agendado" },
    { day: 1, time: "09:00", status: "agendado" },
    { day: 1, time: "11:00", status: "agendado" },
    { day: 2, time: "08:00", status: "agendado" },
  ]

  const appointments = schedule.map((slot, index) => ({
    ...base[index % base.length],
    id: `seed-${index}`,
    date: openDays[slot.day],
    time: slot.time,
    status: slot.status,
  }))

  const reminders: PetReminder[] = [
    { id: "r1", petName: "Bob", species: "Cão", tutorName: "Marcos Vinícius", phone: "(63) 90000-0011", lastBath: d(-21), vaccineName: "V10", vaccineDue: d(5) },
    { id: "r2", petName: "Nina", species: "Gato", tutorName: "Larissa Costa", phone: "(63) 90000-0012", lastBath: d(-9), vaccineName: "Antirrábica", vaccineDue: d(-3) },
    { id: "r3", petName: "Fred", species: "Cão", tutorName: "Eduardo Martins", phone: "(63) 90000-0013", lastBath: d(-30), vaccineName: "Vermífugo", vaccineDue: d(40) },
    { id: "r4", petName: "Amora", species: "Cão", tutorName: "Beatriz Nunes", phone: "(63) 90000-0014", lastBath: d(-16), vaccineName: "Gripe canina", vaccineDue: d(12) },
    { id: "r5", petName: "Simba", species: "Gato", tutorName: "Gustavo Ribeiro", phone: "(63) 90000-0015", lastBath: d(-4), vaccineName: "V4", vaccineDue: d(90) },
  ]

  return { appointments, reminders }
}

function load(): State {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as State
  } catch {
    // dados corrompidos: recomeça com a demonstração
  }
  const fresh = seed()
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh))
  return fresh
}

function getSnapshot() {
  if (!cache) cache = load()
  return cache
}

function setState(next: State) {
  cache = next
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = null
      listener()
    }
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

/** Estado da demonstração, salvo no navegador do visitante. `ready` é falso durante a renderização no servidor. */
export function useDemoStore() {
  const state = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY)
  return { ...state, ready: state !== EMPTY }
}

export function addAppointment(appointment: Omit<Appointment, "id" | "status">) {
  const created: Appointment = { ...appointment, id: crypto.randomUUID(), status: "agendado" }
  const state = getSnapshot()
  setState({ ...state, appointments: [...state.appointments, created] })
  return created
}

export function updateStatus(id: string, status: Status) {
  const state = getSnapshot()
  setState({
    ...state,
    appointments: state.appointments.map((item) => (item.id === id ? { ...item, status } : item)),
  })
}

export function resetDemo() {
  setState(seed())
}
