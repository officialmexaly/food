import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const categories = [{
  id: 'all',
  name: 'All',
  image: '🍽️'
}, {
  id: 'pizza',
  name: 'Pizza',
  image: '🍕'
}, {
  id: 'burger',
  name: 'Burger',
  image: '🍔'
}, {
  id: 'asian',
  name: 'Asian',
  image: '🍜'
}, {
  id: 'mexican',
  name: 'Mexican',
  image: '🌮'
}, {
  id: 'sushi',
  name: 'Sushi',
  image: '🍣'
}, {
  id: 'healthy',
  name: 'Healthy',
  image: '🥗'
}, {
  id: 'dessert',
  name: 'Dessert',
  image: '🍰'
}, {
  id: 'coffee',
  name: 'Coffee',
  image: '☕'
}, {
  id: 'breakfast',
  name: 'Breakfast',
  image: '🍳'
}, {
  id: 'indian',
  name: 'Indian',
  image: '🍛'
}, {
  id: 'thai',
  name: 'Thai',
  image: '🥘'
}, {
  id: 'mediterranean',
  name: 'Mediterranean',
  image: '🥙'
}, {
  id: 'bbq',
  name: 'BBQ',
  image: '🍖'
}, {
  id: 'seafood',
  name: 'Seafood',
  image: '🦞'
}, {
  id: 'vegan',
  name: 'Vegan',
  image: '🌱'
}, {
  id: 'sandwiches',
  name: 'Sandwiches',
  image: '🥪'
}, {
  id: 'soup',
  name: 'Soup',
  image: '🍲'
}, {
  id: 'pasta',
  name: 'Pasta',
  image: '🍝'
}, {
  id: 'wings',
  name: 'Wings',
  image: '🍗'
}, {
  id: 'salad',
  name: 'Salad',
  image: '🥗'
}, {
  id: 'smoothies',
  name: 'Smoothies',
  image: '🥤'
}];
export function CategoryFilter() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const {
        current
      } = scrollRef;
      const scrollAmount = 300;
      if (direction === 'left') {
        current.scrollBy({
          left: -scrollAmount,
          behavior: 'smooth'
        });
      } else {
        current.scrollBy({
          left: scrollAmount,
          behavior: 'smooth'
        });
      }
    }
  };
  return <div className="relative max-w-7xl mx-auto px-4 md:px-6 mb-16 group">
      {/* Scroll Buttons */}
      <button onClick={() => scroll('left')} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-secondary-900 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0">
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button onClick={() => scroll('right')} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-secondary-900 opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Categories List */}
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto no-scrollbar py-4 px-2">
        {categories.map((category, index) => <motion.button key={category.id} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: index * 0.03
      }} className={`flex flex-col items-center gap-3 min-w-[80px] p-2 rounded-xl transition-all ${index === 0 ? 'text-primary-600' : 'text-secondary-500 hover:text-secondary-900'}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-sm transition-transform hover:scale-110 ${index === 0 ? 'bg-primary-100' : 'bg-white'}`}>
              {category.image}
            </div>
            <span className="text-sm font-medium whitespace-nowrap">
              {category.name}
            </span>
          </motion.button>)}
      </div>
    </div>;
}