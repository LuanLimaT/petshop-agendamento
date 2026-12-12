import Link from "next/link"
import { PawPrint } from "lucide-react"
import { business } from "@/lib/data"

export function DemoBanner() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-xs text-white/85">
      Demonstração com dados fictícios, criada por{" "}
      <a href={business.portfolioUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-butter underline underline-offset-2">
        Luan Lima
      </a>
      . Quer um sistema assim para o seu negócio?
    </div>
  )
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${business.name}, início`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-coral text-white">
        <PawPrint size={19} />
      </span>
      <span className="font-display text-xl font-bold leading-none">
        {business.shortName}
        <span className="block text-[11px] font-medium tracking-wide text-soft">banho & tosa</span>
      </span>
    </Link>
  )
}

export function SiteHeader({ minimal = false }: { minimal?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <div className="wrap flex h-[68px] items-center justify-between gap-4">
        <Logo />
        {!minimal && (
          <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <Link href="/#servicos" className="hover:text-coral">
              Serviços
            </Link>
            <Link href="/#planos" className="hover:text-coral">
              Planos
            </Link>
            <Link href="/#como-funciona" className="hover:text-coral">
              Como funciona
            </Link>
            <Link href="/painel" className="hover:text-coral">
              Painel do petshop
            </Link>
          </nav>
        )}
        <div className="flex items-center gap-2">
          {minimal && (
            <Link href="/painel" className="hidden text-sm font-semibold hover:text-coral sm:block">
              Painel do petshop
            </Link>
          )}
          <Link href="/agendar" className="btn-primary px-5 py-2.5">
            Agendar horário
          </Link>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-soft">
            {business.address} · {business.hours}
          </p>
        </div>
        <p className="max-w-sm text-sm text-soft">
          Petshop fictício. Projeto de demonstração desenvolvido por{" "}
          <a href={business.portfolioUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-coral hover:underline">
            Luan Lima
          </a>
          , desenvolvedor em Palmas-TO.
        </p>
      </div>
    </footer>
  )
}
