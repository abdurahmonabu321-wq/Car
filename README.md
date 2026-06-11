# 🚗 Car Rental Booking App
 
Next.js 14 + Tailwind CSS bilan qurilgan luxury car rental landing page.
 
## Loyiha tuzilmasi
 
```
car-rental/
├── app/
│   ├── globals.css       # Tailwind directives + global styles
│   ├── layout.tsx        # Root layout (metadata)
│   └── page.tsx          # Home page
├── components/
│   ├── Navbar.tsx        # Navigatsiya (mobile responsive)
│   ├── Hero.tsx          # Asosiy hero section + car illustration
│   ├── SearchForm.tsx    # Booking search form
│   ├── CarsSection.tsx   # Car cards grid
│   ├── CarCard.tsx       # Bitta car card
│   ├── Features.tsx      # Why choose us section
│   └── Footer.tsx        # Footer
├── data/
│   └── cars.ts           # Mashina ma'lumotlari
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── next.config.js
```
 
## O'rnatish va ishga tushirish
 
```bash
# 1. Papkaga o'ting
cd car-rental
 
# 2. Dependenciylarni o'rnating
npm install
 
# 3. Dev serverni ishga tushiring
npm run dev
```
 
Brauzerda `http://localhost:3000` ni oching.
 
## Texnologiyalar
 
- **Next.js 14** — App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Utility-first CSS
- **React 18** — UI library
## Xususiyatlar
 
- ✅ Dark theme dizayn
- ✅ Responsive (mobile + desktop)
- ✅ Tailwind CSS bilan styled
- ✅ TypeScript
- ✅ Car SVG illustration
- ✅ Search form (location, pickup/return date)
- ✅ Car cards grid (6 ta mashina)
- ✅ Features section
- ✅ Sticky navbar
## Kengaytirish
 
Keyinchalik qo'shish mumkin:
- `/cars` — barcha mashinalar sahifasi
- `/cars/[id]` — mashina detail sahifasi  
- `/bookings` — booking management
- Auth (NextAuth.js)
- Database (Prisma + PostgreSQL)
- Payment (Stripe)
 