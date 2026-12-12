"use client"

import { useEffect, useState } from "react"
import { Check, Copy, MessageCircle, X } from "lucide-react"

type MessageModalProps = {
  title: string
  recipient: string
  message: string
  onClose: () => void
}

/** Prévia da mensagem de WhatsApp. Abre o WhatsApp sem número, para quem testa escolher o contato. */
export default function MessageModal({ title, recipient, message, onClose }: MessageModalProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  const copy = async () => {
    await navigator.clipboard.writeText(message)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-4 sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="text-sm text-soft">Para: {recipient}</p>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 hover:bg-sand" aria-label="Fechar">
            <X size={20} />
          </button>
        </div>

        <div className="mt-5 rounded-2xl bg-[#e7f8df] p-4">
          <p className="whitespace-pre-line text-sm leading-relaxed">{message}</p>
        </div>
        <p className="mt-3 text-xs text-soft">
          Na versão real, esta mensagem é enviada automaticamente pelo WhatsApp do petshop.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button onClick={copy} className="btn-ghost">
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copiada" : "Copiar"}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
