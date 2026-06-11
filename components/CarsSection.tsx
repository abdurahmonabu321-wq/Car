import CarCard from './CarCard'
import { cars } from '../data/cars'
 
export default function CarsSection() {
  return (
    <section className="px-6 md:px-10 py-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-white text-lg font-semibold">Popular picks</h2>
        <a href="/cars" className="text-[#7b9eff] text-sm hover:text-white transition-colors">
          View all →
        </a>
      </div>
 
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  )
}
 