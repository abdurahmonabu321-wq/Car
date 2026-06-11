'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert('Iltimos, barcha maydonlarni toldiring!')
      return
    }
    alert(`Ro'yxatdan o'tdingiz, ${name}!`)
    router.push('/')
  }

  return (
    <main className="min-h-screen bg-[#0f0f1a] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-10 h-10 bg-[#3b5bdb] rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <rect x="1" y="3" width="15" height="13" rx="2"/>
              <path d="M16 8h5l3 4v4h-8V8z"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
          </div>
          <h1 className="text-white text-2xl font-semibold">Ro'yxatdan o'tish</h1>
          <p className="text-white/40 text-sm mt-1">Yangi hisob yarating</p>
        </div>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6">
          <div className="mb-4">
            <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Ism</label>
            <input
              type="text"
              placeholder="Ismingiz"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
            />
          </div>
          <div className="mb-4">
            <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
            />
          </div>
          <div className="mb-6">
            <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Parol</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
            />
          </div>
          <button
            onClick={handleRegister}
            className="w-full bg-[#3b5bdb] hover:bg-[#2a44a8] text-white font-medium py-3 rounded-xl transition-colors"
          >
            Ro'yxatdan o'tish
          </button>
          <p className="text-center text-white/40 text-sm mt-4">
            Hisobingiz bormi?{' '}
            <Link href="/login" className="text-[#7b9eff] hover:text-white">
              Kirish
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
