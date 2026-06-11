const features = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'Fully insured',
      desc: 'Every vehicle comes with comprehensive insurance coverage.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      title: '24/7 support',
      desc: 'Our team is always available to assist you anytime.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      title: 'Easy booking',
      desc: 'Book in under 2 minutes with no hidden fees.',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      ),
      title: 'Free delivery',
      desc: 'We deliver and pick up your car at any location.',
    },
  ]
   
  export default function Features() {
    return (
      <section className="px-6 md:px-10 py-10 border-t border-white/[0.06]">
        <div className="text-center mb-10">
          <p className="text-[#7b9eff] text-xs uppercase tracking-widest mb-2">Why choose us</p>
          <h2 className="text-white text-2xl font-semibold">Everything you need</h2>
        </div>
   
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 hover:border-[#3b5bdb]/30 transition-colors"
            >
              <div className="text-[#7b9eff] mb-3">{icon}</div>
              <h3 className="text-white text-[13px] font-medium mb-1">{title}</h3>
              <p className="text-white/40 text-[12px] leading-relaxed">{desc}</p>
            </div>
          ))}a
        </div>
      </section>
    )
  }