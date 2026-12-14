import { urlServidor } from '@/lib/url'
import type { Metadata } from 'next'
import React from 'react'
import { Jost, Public_Sans } from 'next/font/google'
import './styles.css'

// La primera visita aplica las migraciones de Postgres. Con el tope por defecto Vercel corta la respuesta y la página sale en blanco.
export const maxDuration = 60

const jost = Jost({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-display' })
const publicSans = Public_Sans({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-sans' })

export const metadata: Metadata = {
  metadataBase: new URL(urlServidor()),
  title: { default: 'CMC · Consultoría de calidad y medio ambiente', template: '%s · CMC' },
  description: 'Consultora CMC Sistemas de Mejora, en Logroño: medio ambiente, calidad, ingeniería y asesoría técnica.',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'CMC · Consultoría de calidad y medio ambiente',
    images: [{ url: '/marca/cmc-og.png', width: 1200, height: 1200, alt: 'CMC, consultoría de calidad y medio ambiente' }],
  },
  twitter: { card: 'summary_large_image', images: ['/marca/cmc-og.png'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${jost.variable} ${publicSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
