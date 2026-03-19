import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lexa — Webinar',
  description: 'Como construir uma máquina de contratos com IA no seu escritório',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
