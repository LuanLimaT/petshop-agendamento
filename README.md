# Pelúcia Banho & Tosa: demonstração de agendamento online para petshops

Demonstração de site com agendamento online e painel de gestão para petshops. O petshop e todos os dados são fictícios.

## O que a demo mostra

- **Página do petshop:** serviços com preço por porte do pet, planos mensais e chamadas para agendar.
- **Agendamento online:** o tutor escolhe serviço, porte, dia e um horário livre, e preenche os dados do pet. Horários lotados ou que já passaram ficam bloqueados.
- **Painel do petshop:** agenda do dia com status (agendado, em atendimento, pronto, entregue), faturamento previsto e botão para avisar o tutor que o pet está pronto.
- **Lembretes:** lista de pets com banho atrasado ou vacina vencendo, com a mensagem de WhatsApp pronta.

Os dados ficam salvos no navegador de quem testa (`localStorage`). O botão "Restaurar dados da demonstração", no painel, volta tudo ao estado inicial.

## Rodando localmente

```bash
pnpm install
pnpm dev
```

Acesse http://localhost:3000.

## Tecnologias

Next.js 15 (App Router), React 19, TypeScript e Tailwind CSS 4.

---

Desenvolvido por [Luan Lima](https://portfolio-luan2025.vercel.app).
