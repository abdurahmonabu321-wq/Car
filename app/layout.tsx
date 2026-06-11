import type { Metadata } from 'next'
import './globals.css'
 
export const metadata: Metadata = {
  title: 'CarRental — Luxury Cars on Rent',
  description: 'Book your dream ride in minutes. Premium car rental service.',
}
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0f0f1a] font-sans">{children}</body>
    </html>
  )
}
 