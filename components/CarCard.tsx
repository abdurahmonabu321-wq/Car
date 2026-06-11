interface Car {
    id: number
    name: string
    brand: string
    pricePerDay: number
    seats: number
    transmission: string
    fuel: string
    featured?: boolean
    color: string
  }
   
  interface CarCardProps {
    car: Car
  }
   
  export default function CarCard({ car }: CarCardProps) {
    return (
      <div className={`rounded-xl p-4 border cursor-pointer transition-all duration-200 group
        ${car.featured
          ? 'bg-[#3b5bdb]/10 border-[#3b5bdb]/40 hover:border-[#3b5bdb]/70'
          : 'bg-white/[0.04] border-white/10 hover:border-[#3b5bdb]/40'
        }`}
      >
        {car.featured && (
          <span className="inline-block bg-[#3b5bdb]/20 text-[#7b9eff] text-[10px] font-medium px-2.5 py-0.5 rounded-full mb-2">
            ★ Top pick
          </span>
        )}
   
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-white text-[13px] font-medium">{car.name}</p>
            <p className="text-white/40 text-[11px]">{car.brand}</p>
          </div>
          <div className="text-right">
            <span className="text-[#7b9eff] text-[14px] font-semibold">${car.pricePerDay}</span>
            <span className="text-white/35 text-[10px]">/day</span>
          </div>
        </div>
   
        {/* Car illustration */}
        <div className="w-full h-16 flex items-center justify-center my-3">
          <svg viewBox="0 0 140 60" width="130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="70" cy="54" rx="64" ry="5" fill={`${car.color}20`}/>
            <rect x="12" y="26" width="116" height="22" rx="5" fill={`${car.color}30`}/>
            <rect x="26" y="14" width="88" height="26" rx="9" fill={`${car.color}20`}/>
            <rect x="32" y="17" width="34" height="18" rx="5" fill={`${car.color}40`}/>
            <rect x="74" y="17" width="34" height="18" rx="5" fill={`${car.color}40`}/>
            <rect x="12" y="32" width="116" height="12" rx="3" fill={`${car.color}20`}/>
            <circle cx="32" cy="48" r="9" fill="#111125"/><circle cx="32" cy="48" r="5" fill="#1e1e35"/>
            <circle cx="108" cy="48" r="9" fill="#111125"/><circle cx="108" cy="48" r="5" fill="#1e1e35"/>
            <rect x="10" y="33" width="10" height="5" rx="2" fill="#ffd43b" opacity="0.8"/>
            <rect x="120" y="33" width="10" height="5" rx="2" fill="#ff6b6b" opacity="0.6"/>
          </svg>
        </div>
   
        {/* Features */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: `${car.seats} seats`, icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' },
            { label: car.transmission },
            { label: car.fuel },
          ].map(({ label }) => (
            <span key={label} className="bg-white/[0.06] text-white/45 text-[10px] px-2 py-0.5 rounded-md">
              {label}
            </span>
          ))}
        </div>
   
        {/* Book button */}
        <button className={`w-full mt-3 py-2 rounded-lg text-[12px] font-medium transition-all
          ${car.featured
            ? 'bg-[#3b5bdb] hover:bg-[#2a44a8] text-white'
            : 'bg-white/[0.06] hover:bg-[#3b5bdb]/20 text-white/70 hover:text-white border border-white/10 hover:border-[#3b5bdb]/40'
          }`}
        >
          Book now
        </button>
      </div>
    )
  }