import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Star } from 'lucide-react';
const deals = [{
  id: 1,
  restaurant: 'Burger King',
  offer: '50% OFF',
  description: 'On all combo meals',
  image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  color: 'bg-orange-500',
  rating: 4.5,
  time: '20-30 min'
}, {
  id: 2,
  restaurant: 'Sushi Master',
  offer: 'BOGO FREE',
  description: 'Buy one roll, get one free',
  image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  color: 'bg-red-500',
  rating: 4.8,
  time: '30-45 min'
}, {
  id: 3,
  restaurant: 'Pizza Paradise',
  offer: 'FREE DELIVERY',
  description: 'On orders over $25',
  image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  color: 'bg-green-500',
  rating: 4.3,
  time: '25-40 min'
}, {
  id: 4,
  restaurant: 'Taco Fiesta',
  offer: '20% OFF',
  description: 'Taco Tuesday Special',
  image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  color: 'bg-yellow-500',
  rating: 4.6,
  time: '20-35 min'
}];
export function FeaturedDeals() {
  const scrollRef = useRef<HTMLDivElement>(null);
  return <section className="max-w-7xl mx-auto px-4 md:px-6 mb-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-secondary-900 mb-2">
            Today's Best Deals
          </h2>
          <p className="text-secondary-500">
            Grab these limited-time offers before they're gone!
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => scrollRef.current?.scrollBy({
          left: -300,
          behavior: 'smooth'
        })} className="w-10 h-10 rounded-full border border-secondary-200 flex items-center justify-center hover:bg-secondary-50 transition-colors">
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          <button onClick={() => scrollRef.current?.scrollBy({
          left: 300,
          behavior: 'smooth'
        })} className="w-10 h-10 rounded-full bg-secondary-900 text-white flex items-center justify-center hover:bg-black transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x">
        {deals.map((deal, index) => <motion.div key={deal.id} initial={{
        opacity: 0,
        x: 20
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        delay: index * 0.1
      }} className="min-w-[300px] md:min-w-[400px] snap-start relative group cursor-pointer">
            <div className="relative h-64 rounded-3xl overflow-hidden">
              <img src={deal.image} alt={deal.restaurant} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute top-4 left-4">
                <span className={`${deal.color} text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-lg`}>
                  {deal.offer}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-black mb-1">{deal.restaurant}</h3>
                <p className="text-white/80 mb-4">{deal.description}</p>

                <div className="flex items-center gap-4 text-sm font-medium">
                  <div className="flex items-center gap-1 bg-white/20 backdrop-blur px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{deal.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/20 backdrop-blur px-2 py-1 rounded-lg">
                    <Clock className="w-4 h-4" />
                    <span>{deal.time}</span>
                  </div>
                  <button className="ml-auto bg-white text-secondary-900 px-4 py-2 rounded-full font-bold text-xs hover:bg-secondary-100 transition-colors">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>)}
      </div>
    </section>;
}