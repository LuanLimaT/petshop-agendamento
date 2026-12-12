export type Size = "P" | "M" | "G"
export type Species = "Cão" | "Gato"
export type Status = "agendado" | "em-atendimento" | "pronto" | "entregue" | "cancelado"

export type Service = {
  id: string
  name: string
  description: string
  minutes: number
  prices: Record<Size, number>
}

export type Appointment = {
  id: string
  date: string // AAAA-MM-DD
  time: string // HH:MM
  serviceId: string
  size: Size
  petName: string
  species: Species
  breed: string
  tutorName: string
  phone: string
  notes: string
  status: Status
}

export type PetReminder = {
  id: string
  petName: string
  species: Species
  tutorName: string
  phone: string
  lastBath: string
  vaccineName: string
  vaccineDue: string
}

export const business = {
  name: "Pelúcia Banho & Tosa",
  shortName: "Pelúcia",
  address: "Quadra 104 Norte, Palmas-TO",
  hours: "Seg a Sex, 8h às 18h · Sáb, 8h às 13h",
  portfolioUrl: "https://portfolio-luan2025.vercel.app",
}

export const sizes: { id: Size; label: string; hint: string }[] = [
  { id: "P", label: "Pequeno", hint: "até 10 kg" },
  { id: "M", label: "Médio", hint: "10 a 25 kg" },
  { id: "G", label: "Grande", hint: "acima de 25 kg" },
]

export const services: Service[] = [
  {
    id: "banho",
    name: "Banho",
    description: "Banho com shampoo neutro, secagem, escovação, limpeza de ouvidos e perfume.",
    minutes: 60,
    prices: { P: 45, M: 60, G: 80 },
  },
  {
    id: "banho-tosa-higienica",
    name: "Banho + tosa higiênica",
    description: "Banho completo e tosa das patas, barriga e região íntima para mais conforto.",
    minutes: 75,
    prices: { P: 60, M: 75, G: 95 },
  },
  {
    id: "banho-tosa",
    name: "Banho + tosa completa",
    description: "Banho completo e tosa na máquina ou tesoura, no estilo que você preferir.",
    minutes: 120,
    prices: { P: 85, M: 110, G: 140 },
  },
  {
    id: "hidratacao",
    name: "Banho + hidratação",
    description: "Banho com máscara hidratante para pelos macios, brilhantes e sem nós.",
    minutes: 90,
    prices: { P: 70, M: 90, G: 115 },
  },
]

export const packages = [
  {
    name: "Plano Cheiroso",
    detail: "2 banhos por mês",
    price: "a partir de R$ 80/mês",
    perks: ["Horário garantido", "Lembrete antes de cada banho", "Economia de 11%"],
    highlight: false,
  },
  {
    name: "Plano Pelúcia",
    detail: "4 banhos por mês",
    price: "a partir de R$ 150/mês",
    perks: ["Horário fixo toda semana", "1 hidratação de cortesia", "Economia de 17%"],
    highlight: true,
  },
  {
    name: "Plano Completo",
    detail: "2 banhos + 1 tosa por mês",
    price: "a partir de R$ 160/mês",
    perks: ["Tosa no estilo que você escolher", "Lembrete antes de cada serviço", "Economia de 15%"],
    highlight: false,
  },
]

export const OPEN_HOURS: Record<number, [number, number] | null> = {
  0: null, // domingo fechado
  1: [8, 18],
  2: [8, 18],
  3: [8, 18],
  4: [8, 18],
  5: [8, 18],
  6: [8, 13],
}

/** Quantos pets podem ser atendidos no mesmo horário (dois banhistas). */
export const SLOT_CAPACITY = 2

export function getService(id: string) {
  return services.find((service) => service.id === id) ?? services[0]
}

export function priceOf(appointment: Pick<Appointment, "serviceId" | "size">) {
  return getService(appointment.serviceId).prices[appointment.size]
}
