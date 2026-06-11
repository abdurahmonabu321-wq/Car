'use client'
import { useState } from 'react'
import { cars } from '@/data/cars'
import Link from 'next/link'

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const car = cars.find((c) => c.id === Number(params.id))
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [booked, setBooked] = useState(false)

  if (!car) {
    return (
      <main className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
        <p className="text-white">Mashina topilmadi</p>
      </main>
    )
  }

  const handleBook = () => {
    if (!pickupDate || !returnDate) {
      alert('Iltimos, sanalarni tanlang!')
      return
    }
    setBooked(true)
  }

  if (booked) {
    return (
      <main className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-10 text-center max-w-md">
          <div className="text-4xl mb-4">✅</div>
          <h2 className="text-white text-xl font-semibold mb-2">Booking muvaffaqiyatli!</h2>
          <p className="text-white/50 text-sm mb-2">{car.name}</p>
          <p className="text-white/50 text-sm mb-6">{pickupDate} → {returnDate}</p>
          <Link href="/" className="bg-[#3b5bdb] text-white px-6 py-3 rounded-xl text-sm font-medium">
            Bosh sahifaga
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0f0f1a] px-6 md:px-10 py-10">
      <Link href="/cars" className="text-white/50 hover:text-white text-sm mb-8 inline-block">
        ← Orqaga
      </Link>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-white text-3xl font-semibold">{car.name}</h1>
              <p className="text-white/40 mt-1">{car.brand}</p>
            </div>
            <div className="text-right">
              <span className="text-[#7b9eff] text-3xl font-bold">${car.pricePerDay}</span>
              <span className="text-white/35 text-sm">/day</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Seats', value: `${car.seats} ta` },
              { label: 'Transmission', value: car.transmission },
              { label: 'Fuel', value: car.fuel },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/[0.04] rounded-xl p-4 text-center">
                <p className="text-white/40 text-xs mb-1">{label}</p>
                <p className="text-white font-medium text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8">
          <h2 className="text-white text-lg font-semibold mb-6">Booking</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Pickup date</label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 [color-scheme:dark]"
              />
            </div>
            <div>
              <label className="block text-white/45 text-xs mb-2 uppercase tracking-wider">Return date</label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-4 py-3 text-white/75 text-sm focus:outline-none focus:border-[#3b5bdb]/60 [color-scheme:dark]"
              />
            </div>
          </div>

          <button
            onClick={handleBook}
            className="w-full bg-[#3b5bdb] hover:bg-[#2a44a8] text-white font-medium py-3 rounded-xl transition-colors"
          >
            Book now — ${car.pricePerDay}/day
          </button>
        </div>
      </div>
    </main>
  )
}