'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Cars', href: '/cars' },
    { label: 'My Bookings', href: '/bookings' },
  ]

  return (
    <nav className="flex items-center justify-between px-6 md:px-10 py-4 border-b border-white/[0.08] bg-white/[0.02] sticky top-0 z-50 backdrop-blur-md">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <div className="w-7 h-7 bg-[#3b5bdb] rounded-lg flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="3" width="15" height="13" rx="2" />
            <path d="M16 8h5l3 4v4h-8V8z" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
        </div>
        <span className="font-semibold text-white text-[15px]">CarRental</span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-7">
        {[
          { label: 'Home', href: '/' },
          { label: 'Cars', href: '/cars' },
          { label: 'My Bookings', href: '/bookings' },
        ].map(({ label, href }) => (
          <Link key={label} href={href} className="text-white/60 hover:text-white text-sm transition-colors">
            {label}
          </Link>
        ))}
      </div>

      {/* Right side */}
      <div className="hidden md:flex items-center gap-3">
        <div className="flex items-center gap-2 bg-white/[0.07] border border-white/10 rounded-full px-4 py-1.5 cursor-pointer">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <span className="text-white/40 text-xs">Search cars</span>
        </div>
        <Link href="/list-car">
          <button className="border border-white/25 text-white/70 hover:text-white hover:border-white/50 text-xs px-4 py-2 rounded-lg transition-all">
            List cars
          </button>
        </Link>
        <Link href="/login">
          <button className="bg-[#3b5bdb] hover:bg-[#2a44a8] text-white text-xs font-medium px-5 py-2 rounded-lg transition-colors">
            Login
          </button>
        </Link>
      </div>

      {/* Mobile menu button */}
      <button
        className="md:hidden text-white/70 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {menuOpen ? (
            <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>
          ) : (
            <><line x1="3" x2="21" y1="6" y2="6" /><line x1="3" x2="21" y1="12" y2="12" /><line x1="3" x2="21" y1="18" y2="18" /></>
          )}
        </svg>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0f0f1a] border-b border-white/10 px-6 py-4 md:hidden flex flex-col gap-3">
          {['Home', 'Cars', 'My Bookings'].map((item) => (
            <Link key={item} href="#" className="text-white/70 text-sm py-1">{item}</Link>
          ))}
          <div className="flex gap-3 pt-2 border-t border-white/10">
            <button className="border border-white/25 text-white/70 text-sm px-4 py-2 rounded-lg flex-1">List cars</button>
            <button className="bg-[#3b5bdb] text-white text-sm font-medium px-4 py-2 rounded-lg flex-1">Login</button>
          </div>
        </div>
      )}
    </nav>
  )
}