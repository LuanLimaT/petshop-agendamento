import Link from "next/link"
import { Bell, CalendarCheck, Check, Clock, Heart, MapPin, PawPrint, ShieldCheck, Sparkles } from "lucide-react"
import { DemoBanner, SiteFooter, SiteHeader } from "@/components/chrome"
import PriceList from "@/components/price-list"
import { business, packages } from "@/lib/data"

const steps = [
  { icon: CalendarCheck, title: "Escolha o horário", text: "Veja os horários livres e agende em menos de 1 minuto, a qualquer hora do dia." },
  { icon: Bell, title: "Receba o lembrete", text: "Um dia antes, você recebe um aviso no WhatsApp para não esquecer." },
  { icon: Heart, title: "Busque seu pet cheiroso", text: "Avisamos assim que ele estiver pronto. Nada de ficar ligando para saber." },
]

const perks = [
  { icon: ShieldCheck, title: "Produtos hipoalergênicos", text: "Shampoos neutros e seguros para peles sensíveis." },
  { icon: Sparkles, title: "Ambiente sem estresse", text: "Secagem silenciosa e equipe treinada para pets ansiosos." },
  { icon: Clock, title: "Pontualidade", text: "Horário marcado é horário cumprido. Sem fila de espera." },
]

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner />
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="overflow-hidden">
          <div className="wrap grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
            <div>
              <span className="pill bg-mint text-teal">
                <PawPrint size={14} /> Banho e tosa em Palmas
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.05] md:text-6xl">
                Seu pet cheiroso, <span className="text-coral">sem precisar mandar mensagem.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-soft">
                Escolha o serviço e o horário livre direto pelo site. A gente confirma, lembra você no dia e avisa quando
                seu pet estiver pronto.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/agendar" className="btn-primary px-7 py-4 text-base">
                  Agendar banho agora
                </Link>
                <a href="#servicos" className="btn-ghost px-6 py-4 text-base">
                  Ver preços
                </a>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-soft">
                <MapPin size={16} className="text-coral" /> {business.address}
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
              <div className="aspect-square rounded-[42%_58%_55%_45%/48%_42%_58%_52%] bg-butter" />
              <PawPrint className="absolute left-[18%] top-[16%] h-28 w-28 rotate-[-18deg] text-coral/25" />
              <PawPrint className="absolute bottom-[14%] right-[16%] h-20 w-20 rotate-12 text-teal/20" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[130px] leading-none md:text-[160px]">
                🐶
              </span>

              <div className="card absolute -left-2 top-6 w-56 p-4 shadow-xl md:-left-10">
                <p className="flex items-center gap-2 text-xs font-bold text-teal">
                  <CalendarCheck size={15} /> Agendamento confirmado
                </p>
                <p className="mt-1.5 text-sm font-bold">Thor · Banho + tosa</p>
                <p className="text-xs text-soft">Amanhã, às 9h30</p>
              </div>

              <div className="card absolute -right-2 bottom-8 w-60 p-4 shadow-xl md:-right-8">
                <p className="flex items-center gap-2 text-xs font-bold text-coral">
                  <Bell size={15} /> Seu pet está pronto!
                </p>
                <p className="mt-1.5 text-sm text-soft">A Luna já está cheirosa esperando por você. 🧡</p>
              </div>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section id="como-funciona" className="bg-white py-16 md:py-20">
          <div className="wrap">
            <h2 className="text-center text-3xl font-bold md:text-4xl">Simples assim</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map(({ icon: Icon, title, text }, index) => (
                <div key={title} className="rounded-3xl bg-cream p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-coral text-white">
                      <Icon size={21} />
                    </span>
                    <span className="font-display text-sm font-semibold text-soft">Passo {index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-soft">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="py-16 md:py-24">
          <div className="wrap">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold md:text-4xl">Serviços e preços</h2>
              <p className="mt-3 text-soft">Escolha o porte do seu pet para ver o valor. Sem surpresa na hora de pagar.</p>
            </div>
            <div className="mt-8">
              <PriceList />
            </div>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" className="bg-sand py-16 md:py-24">
          <div className="wrap">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold md:text-4xl">Planos mensais</h2>
              <p className="mt-3 text-soft">Banho garantido todo mês, com desconto e horário reservado para o seu pet.</p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {packages.map((plan) => (
                <article
                  key={plan.name}
                  className={`relative flex flex-col rounded-3xl p-7 ${
                    plan.highlight ? "bg-ink text-white shadow-2xl md:-translate-y-3" : "border border-line bg-white"
                  }`}
                >
                  {plan.highlight && <span className="pill absolute -top-3 left-7 bg-coral text-white">Mais escolhido</span>}
                  <h3 className="text-2xl font-semibold">{plan.name}</h3>
                  <p className={`mt-1 text-sm ${plan.highlight ? "text-white/70" : "text-soft"}`}>{plan.detail}</p>
                  <p className={`mt-5 font-display text-xl font-bold ${plan.highlight ? "text-butter" : "text-coral"}`}>{plan.price}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-sm">
                        <Check size={17} className={plan.highlight ? "text-butter" : "text-teal"} />
                        {perk}
                      </li>
                    ))}
                  </ul>
                  <Link href="/agendar" className={`mt-7 ${plan.highlight ? "btn-primary" : "btn-ghost"}`}>
                    Quero este plano
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Diferenciais */}
        <section className="py-16 md:py-24">
          <div className="wrap grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-center">
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">Cuidado de verdade, do jeitinho que seu pet merece</h2>
              <p className="mt-4 text-soft">{business.hours}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {perks.map(({ icon: Icon, title, text }) => (
                <div key={title} className="card p-5">
                  <Icon size={24} className="text-teal" />
                  <h3 className="mt-4 text-lg font-semibold leading-tight">{title}</h3>
                  <p className="mt-2 text-sm text-soft">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="wrap pb-20">
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-coral px-8 py-10 text-white md:flex-row md:items-center md:px-12">
            <div>
              <h2 className="text-3xl font-bold">Bora deixar seu pet cheiroso?</h2>
              <p className="mt-2 text-white/85">Escolha um horário livre agora mesmo. Leva menos de 1 minuto.</p>
            </div>
            <Link href="/agendar" className="inline-flex shrink-0 items-center rounded-full bg-white px-7 py-4 font-bold text-coral transition hover:bg-butter">
              Agendar horário
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
