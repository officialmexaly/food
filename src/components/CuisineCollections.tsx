import React from 'react';
import { motion } from 'framer-motion';
const cuisines = [{
  id: 1,
  name: 'Italian',
  count: '45+ Places',
  image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 2,
  name: 'Asian',
  count: '38+ Places',
  image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 3,
  name: 'Mexican',
  count: '25+ Places',
  image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 4,
  name: 'American',
  count: '60+ Places',
  image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 5,
  name: 'Mediterranean',
  count: '18+ Places',
  image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 6,
  name: 'Indian',
  count: '30+ Places',
  image: 'https://images.unsplash.com/photo-1585937421612-70a008356f36?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}];
export function CuisineCollections() {
  return <section className="max-w-7xl mx-auto px-4 md:px-6 mb-20">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-black text-secondary-900 mb-2">
          Explore Cuisines
        </h2>
        <p className="text-secondary-500">
          Discover new tastes from around the world.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {cuisines.map((cuisine, index) => <motion.div key={cuisine.id} initial={{
        opacity: 0,
        scale: 0.95
      }} whileInView={{
        opacity: 1,
        scale: 1
      }} viewport={{
        once: true
      }} transition={{
        delay: index * 0.1
      }} className="group relative h-40 md:h-56 rounded-2xl overflow-hidden cursor-pointer">
            <img src={cuisine.image} alt={cuisine.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute bottom-0 left-0 p-4 md:p-6">
              <h3 className="text-xl md:text-2xl font-black text-white mb-1 group-hover:translate-x-2 transition-transform">
                {cuisine.name}
              </h3>
              <p className="text-white/80 text-sm font-medium group-hover:translate-x-2 transition-transform delay-75">
                {cuisine.count}
              </p>
            </div>
          </motion.div>)}
      </div>
    </section>;
}