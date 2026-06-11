'use client'
import { useState } from 'react'
 
const locations = ['Tashkent', 'Samarkand', 'Bukhara', 'Namangan', 'Andijan']
 
export default function SearchForm() {
  const [location, setLocation] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
 
  return (
    <div className="mx-4 md:mx-10 bg-white/[0.05] border border-white/10 rounded-2xl p-4 md:p-5">
      <div className="flex flex-col md:flex-row gap-3 md:items-end">
        {/* Pickup Location */}
        <div className="flex-1">
          <label className="block text-white/45 text-[11px] mb-2 uppercase tracking-wider">
            Pickup location
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-3 py-2.5 text-[13px] text-white/75 appearance-none cursor-pointer focus:outline-none focus:border-[#3b5bdb]/60 transition-colors"
          >
            <option value="" disabled>Please select location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc} className="bg-[#1a1a2e]">{loc}</option>
            ))}
          </select>
        </div>
 
        {/* Pickup Date */}
        <div className="flex-1">
          <label className="block text-white/45 text-[11px] mb-2 uppercase tracking-wider">
            Pickup date
          </label>
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-3 py-2.5 text-[13px] text-white/75 cursor-pointer focus:outline-none focus:border-[#3b5bdb]/60 transition-colors [color-scheme:dark]"
          />
        </div>
 
        {/* Return Date */}
        <div className="flex-1">
          <label className="block text-white/45 text-[11px] mb-2 uppercase tracking-wider">
            Return date
          </label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="w-full bg-white/[0.06] border border-white/10 rounded-lg px-3 py-2.5 text-[13px] text-white/75 cursor-pointer focus:outline-none focus:border-[#3b5bdb]/60 transition-colors [color-scheme:dark]"
          />
        </div>
 
        {/* Search Button */}
        <button className="flex items-center justify-center gap-2 bg-[#3b5bdb] hover:bg-[#2a44a8] text-white font-medium text-sm px-6 py-2.5 rounded-lg transition-colors whitespace-nowrap">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          Search
        </button>
      </div>
    </div>
  )
}
 