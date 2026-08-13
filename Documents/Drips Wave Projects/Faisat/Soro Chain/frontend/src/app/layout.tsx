import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Soro Chain',
  description: 'Accessible blockchain platform for managing digital assets',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
