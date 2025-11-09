import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Custom Mug Designer - AI-Powered Mug Design Platform',
  description: 'Create unique custom mugs with AI-generated designs. Design, preview, and order your personalized mugs with DALL-E powered image generation.',
  keywords: 'custom mugs, AI design, personalized mugs, DALL-E, print on demand',
  openGraph: {
    title: 'Custom Mug Designer',
    description: 'Create unique custom mugs with AI-generated designs',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
