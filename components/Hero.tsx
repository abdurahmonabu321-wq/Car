export default function Hero() {
    return (
      <section className="px-6 md:px-10 pt-14 pb-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 bg-[#3b5bdb]/15 border border-[#3b5bdb]/35 rounded-full px-3.5 py-1 mb-6">
            <span className="w-1.5 h-1.5 bg-[#3b5bdb] rounded-full inline-block"></span>
            <span className="text-[#7b9eff] text-xs">Premium fleet available</span>
          </div>
   
          <h1 className="text-white text-4xl md:text-5xl font-semibold leading-[1.15] mb-4">
            Luxury Cars<br />
            on <span className="text-[#3b5bdb]">Rent</span>
          </h1>
   
          <p className="text-white/50 text-[15px] leading-relaxed mb-8 max-w-md">
            Book your dream ride in minutes. Wide selection of premium vehicles for every occasion — business, leisure, or adventure.
          </p>
   
          <div className="flex gap-3 mb-10">
            <button className="bg-[#3b5bdb] hover:bg-[#2a44a8] text-white font-medium text-sm px-6 py-3 rounded-lg transition-colors">
              Browse Cars
            </button>
            <button className="flex items-center gap-2 bg-white/[0.06] hover:bg-white/10 border border-white/15 text-white/75 hover:text-white text-sm px-6 py-3 rounded-lg transition-all">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
              How it works
            </button>
          </div>
   
          {/* Stats */}
          <div className="flex gap-8">
            {[
              { value: '500+', label: 'Cars available' },
              { value: '12k+', label: 'Happy clients' },
              { value: '4.9★', label: 'Avg rating' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-white text-xl font-semibold">{value}</div>
                <div className="text-white/40 text-[11px] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
   
        {/* Right: Car illustration */}
        <div className="relative flex items-end justify-center pb-6">
          {/* Glow */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-72 h-12 bg-[#3b5bdb]/20 rounded-full blur-2xl"></div>
   
          {/* Car SVG */}
          <svg
            viewBox="0 0 480 220"
            className="w-full max-w-md relative z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Shadow */}
            <ellipse cx="240" cy="210" rx="210" ry="10" fill="rgba(59,91,219,0.15)"/>
   
            {/* Body */}
            <rect x="50" y="110" width="380" height="75" rx="12" fill="#1e2040"/>
            {/* Cabin */}
            <rect x="90" y="70" width="280" height="90" rx="18" fill="#161830"/>
            {/* Windows */}
            <rect x="105" y="78" width="110" height="60" rx="10" fill="#2d4a8a" opacity="0.75"/>
            <rect x="225" y="78" width="110" height="60" rx="10" fill="#2d4a8a" opacity="0.75"/>
            {/* Pillar */}
            <line x1="220" y1="78" x2="220" y2="138" stroke="rgba(255,255,255,0.05)" strokeWidth="2"/>
   
            {/* Lower body detail */}
            <rect x="50" y="150" width="380" height="28" rx="6" fill="#161830"/>
   
            {/* Front light */}
            <rect x="48" y="145" width="18" height="10" rx="3" fill="#ffd43b" opacity="0.9"/>
            {/* Rear light */}
            <rect x="414" y="145" width="18" height="10" rx="3" fill="#ff4444" opacity="0.7"/>
   
            {/* Grille */}
            <rect x="55" y="160" width="30" height="12" rx="3" fill="#252545"/>
   
            {/* Wheels */}
            <circle cx="130" cy="188" r="28" fill="#0d0d1a"/>
            <circle cx="130" cy="188" r="20" fill="#161830"/>
            <circle cx="130" cy="188" r="10" fill="#252545"/>
            <circle cx="350" cy="188" r="28" fill="#0d0d1a"/>
            <circle cx="350" cy="188" r="20" fill="#161830"/>
            <circle cx="350" cy="188" r="10" fill="#252545"/>
   
            {/* Hubcap details */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <line
                key={i}
                x1={130 + Math.cos((angle * Math.PI) / 180) * 10}
                y1={188 + Math.sin((angle * Math.PI) / 180) * 10}
                x2={130 + Math.cos((angle * Math.PI) / 180) * 18}
                y2={188 + Math.sin((angle * Math.PI) / 180) * 18}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ))}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <line
                key={i}
                x1={350 + Math.cos((angle * Math.PI) / 180) * 10}
                y1={188 + Math.sin((angle * Math.PI) / 180) * 10}
                x2={350 + Math.cos((angle * Math.PI) / 180) * 18}
                y2={188 + Math.sin((angle * Math.PI) / 180) * 18}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ))}
          </svg>
        </div>
      </section>
    )
  }