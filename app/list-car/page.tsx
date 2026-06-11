'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'

export default function ListCarPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '', brand: '', price: '', seats: '', transmission: 'Auto', fuel: 'Petrol', location: ''
  })

  const handleSubmit = () => {
    if (!form.name || !form.brand || !form.price || !form.location) {
      alert('Iltimos, barcha maydonlarni to\'ldiring!')
      return
    }
    alert('Mashinangiz muvaffaqiyatli qo\'shildi!')
    router.push('/cars')
  }

  return (
    <main className="min-h-screen bg-[#0f0f1a]">
      <Navbar />
      <div className="px-6 md:px-10 py-10 max-w-2xl mx-auto">
        <h1 className="text-white text-2xl font-semibold mb-2">Mashina qo'shish</h1>
        <p className="text-white/40 text-sm mb-8">Mashinangizni ijaraga bering</p>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Mashina nomi</label>
              <input
                type="text"
                placeholder="BMW 5 Series"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
              />
            </div>
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Brand</label>
              <input
                type="text"
                placeholder="BMW"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
              />
            </div>
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Narx ($/kun)</label>
              <input
                type="number"
                placeholder="89"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
              />
            </div>
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">O'rindiqlar soni</label>
              <input
                type="number"
                placeholder="5"
                value={form.seats}
                onChange={(e) => setForm({ ...form, seats: e.target.value })}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
              />
            </div>
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Uzatmalar qutisi</label>
              <select
                value={form.transmission}
                onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none [color-scheme:dark]"
              >
                {['Auto', 'Manual'].map((t) => (
                  <option key={t} value={t} className="bg-[#1a1a2e]">{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Yoqilg'i turi</label>
              <select
                value={form.fuel}
                onChange={(e) => setForm({ ...form, fuel: e.target.value })}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none [color-scheme:dark]"
              >
                {['Petrol', 'Diesel', 'Hybrid', 'Electric'].map((f) => (
                  <option key={f} value={f} className="bg-[#1a1a2e]">{f}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Joylashuv</label>
            <input
              type="text"
              placeholder="Toshkent"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/25"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="w-full bg-[#3b5bdb] hover:bg-[#2a44a8] text-white font-medium py-3 rounded-xl transition-colors"
          >
            Qo'shish
          </button>
        </div>
      </div>
    </main>
  )
}