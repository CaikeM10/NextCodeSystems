import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: 'TechGov Solutions | Software para Gestão Pública e Empresarial',
  description: 'Desenvolvemos soluções de software para o setor público e empresas que buscam eficiência, transparência e escalabilidade. Especialistas em GovTech, sistemas de protocolo, licitações, transparência e mais.',
  keywords: ['software', 'govtech', 'gestão pública', 'licitações', 'transparência', 'protocolo eletrônico', 'prefeitura', 'câmara municipal', 'SaaS'],
  authors: [{ name: 'TechGov Solutions' }],
  creator: 'TechGov Solutions',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://techgovsolutions.com.br',
    title: 'TechGov Solutions | Software para Gestão Pública e Empresarial',
    description: 'Desenvolvemos soluções de software para o setor público e empresas que buscam eficiência, transparência e escalabilidade.',
    siteName: 'TechGov Solutions',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechGov Solutions | Software para Gestão Pública e Empresarial',
    description: 'Desenvolvemos soluções de software para o setor público e empresas que buscam eficiência, transparência e escalabilidade.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A2540',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TechGov Solutions',
  description: 'Desenvolvemos soluções de software para o setor público e empresas que buscam eficiência, transparência e escalabilidade.',
  url: 'https://techgovsolutions.com.br',
  logo: 'https://techgovsolutions.com.br/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+55-11-99999-9999',
    contactType: 'customer service',
    areaServed: 'BR',
    availableLanguage: 'Portuguese',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'São Paulo',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  sameAs: [
    'https://linkedin.com/company/techgovsolutions',
    'https://instagram.com/techgovsolutions',
    'https://github.com/techgovsolutions',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth bg-[#F8FAFC]">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-[#F8FAFC]`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
