'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { cars } from '@/data/cars'
import Link from 'next/link'
import Navbar from '@/components/Navbar'

export default function CarsPage() {
  const searchParams = useSearchParams()
  const [search, setSearch] = useState('')
  const [fuel, setFuel] = useState('All')

  useEffect(() => {
    const loc = searchParams.get('location')
    if (loc) setSearch(loc)
  }, [searchParams])

  const filtered = cars.filter((car) => {
    const matchSearch = car.name.toLowerCase().includes(search.toLowerCase()) ||
      car.brand.toLowerCase().includes(search.toLowerCase()) ||
      search === '' || search === undefined
    const matchFuel = fuel === 'All' || car.fuel === fuel
    return matchSearch && matchFuel
  })

  return (
    <main className="min-h-screen bg-[#0f0f1a]">
      <Navbar />
      <div className="px-6 md:px-10 py-10">
        <h1 className="text-white text-2xl font-semibold mb-2">All Cars</h1>

        {searchParams.get('location') && (
          <p className="text-white/40 text-sm mb-6">
            📍 {searchParams.get('location')} · 
            📅 {searchParams.get('pickup')} → {searchParams.get('return')}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            type="text"
            placeholder="Mashina qidiring..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-white/[0.06] border border-white/10 rounded-lg px-4 py-2.5 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 placeholder:text-white/30"
          />
          <select
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
            className="bg-white/[0.06] border border-white/10 rounded-lg px-4 py-2.5 text-white/75 text-sm focus:outline-none [color-scheme:dark]"
          >
            {['All', 'Petrol', 'Diesel', 'Hybrid', 'Electric'].map((f) => (
              <option key={f} value={f} className="bg-[#1a1a2e]">{f}</option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/40 text-lg">Mashina topilmadi</p>
            <button onClick={() => { setSearch(''); setFuel('All') }} className="mt-4 text-[#7b9eff] text-sm">
              Filterni tozalash
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((car) => (
              <Link key={car.id} href={`/cars/${car.id}`}>
                <div className="bg-white/[0.04] border border-white/10 rounded-xl p-5 hover:border-[#3b5bdb]/40 transition-all cursor-pointer">
                  <div className="flex justify-between mb-3">
                    <div>
                      <p className="text-white font-medium">{car.name}</p>
                      <p className="text-white/40 text-xs">{car.brand}</p>
                    </div>
                    <span className="text-[#7b9eff] font-semibold">
                      ${car.pricePerDay}
                      <span className="text-white/35 text-xs">/day</span>
                    </span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {[car.transmission, car.fuel, `${car.seats} seats`].map((f) => (
                      <span key={f} className="bg-white/[0.06] text-white/45 text-[10px] px-2 py-0.5 rounded-md">{f}</span>
                    ))}
                  </div>
                  <button className="w-full mt-4 bg-[#3b5bdb] hover:bg-[#2a44a8] text-white text-xs font-medium py-2 rounded-lg transition-colors">
                    View details
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
