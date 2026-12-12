import type { Metadata } from "next"
import { Fredoka, Nunito } from "next/font/google"
import "./globals.css"

const display = Fredoka({ subsets: ["latin"], variable: "--font-display-face" })
const body = Nunito({ subsets: ["latin"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "Pelúcia Banho & Tosa | Demonstração de agendamento online",
  description:
    "Demonstração de site com agendamento online e painel para petshops, criada por Luan Lima. Dados fictícios.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
