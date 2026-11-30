import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TTS System',
  description: 'Interactive text-to-speech system with voice customization, emotion, gesture, and noise detection',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
