export default function Footer() {
    return (
      <footer className="border-t border-white/[0.06] px-6 md:px-10 py-8 mt-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#3b5bdb] rounded-md flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <rect x="1" y="3" width="15" height="13" rx="2"/>
                  <path d="M16 8h5l3 4v4h-8V8z"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
              </div>
              <span className="text-white font-medium text-sm">CarRental</span>
            </div>
            <p className="text-white/35 text-xs max-w-xs">
              Premium car rental service. Book your dream ride in minutes.
            </p>
          </div>
   
          <div className="flex gap-8 text-xs text-white/40">
            {['About', 'Cars', 'Contact', 'Privacy'].map((link) => (
              <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>
            ))}
          </div>
        </div>
        <div className="mt-6 pt-5 border-t border-white/[0.06] text-center text-white/25 text-xs">
          © 2024 CarRental. All rights reserved.
        </div>
      </footer>
    )
  }
   