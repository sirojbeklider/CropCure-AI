import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CropCure AI - Hosilni himoya qiling',
  description: 'O\'simliklar salomatligini AI orqali diagnostika qilish',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  themeColor: '#22c55e',
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="CropCure AI" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}

