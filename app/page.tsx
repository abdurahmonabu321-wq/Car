import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import SearchForm from '@/components/SearchForm'
import CarsSection from '@/components/CarsSection'
import Features from '@/components/Features'
import Footer from '@/components/Footer'
 
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f1a]">
      <Navbar />
      <Hero />
      <SearchForm />
      <CarsSection />
      <Features />
      <Footer />
    </main>
  )
}
 