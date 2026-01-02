import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { CategoryFilter } from '../components/CategoryFilter';
import { RestaurantCard } from '../components/RestaurantCard';
import { FilterPanel } from '../components/FilterPanel';
import { FeaturedDeals } from '../components/FeaturedDeals';
import { PopularDishes } from '../components/PopularDishes';
import { CuisineCollections } from '../components/CuisineCollections';
import { HowItWorks } from '../components/HowItWorks';
import { DownloadApp } from '../components/DownloadApp';
import { TrustStats } from '../components/TrustStats';
import { Filter, ArrowRight } from 'lucide-react';
const restaurants = [{
  id: 1,
  name: 'Burger King',
  image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.5,
  reviews: 200,
  cuisine: ['Burgers', 'American'],
  deliveryTime: '15-25 min',
  deliveryFee: 0.99,
  promo: 'Free Item',
  isNew: false
}, {
  id: 2,
  name: 'Sushi Master',
  image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.8,
  reviews: 1200,
  cuisine: ['Japanese', 'Sushi'],
  deliveryTime: '30-45 min',
  deliveryFee: 2.99,
  isNew: true
}, {
  id: 3,
  name: 'Pizza Paradise',
  image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.3,
  reviews: 850,
  cuisine: ['Italian', 'Pizza'],
  deliveryTime: '25-40 min',
  deliveryFee: 'Free delivery',
  promo: '20% Off'
}, {
  id: 4,
  name: 'Green Bowl',
  image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.9,
  reviews: 500,
  cuisine: ['Healthy', 'Salads'],
  deliveryTime: '15-30 min',
  deliveryFee: 1.49,
  isNew: false
}, {
  id: 5,
  name: 'Taco Fiesta',
  image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.6,
  reviews: 320,
  cuisine: ['Mexican', 'Tacos'],
  deliveryTime: '20-35 min',
  deliveryFee: 1.99,
  isNew: false
}, {
  id: 6,
  name: 'Wok & Roll',
  image: 'https://images.unsplash.com/photo-1552611052-33e04de081de?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.4,
  reviews: 150,
  cuisine: ['Asian', 'Chinese'],
  deliveryTime: '35-50 min',
  deliveryFee: 'Free delivery',
  isNew: true
}, {
  id: 7,
  name: 'Sweet Tooth',
  image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.7,
  reviews: 450,
  cuisine: ['Dessert', 'Bakery'],
  deliveryTime: '10-20 min',
  deliveryFee: 0.99,
  promo: 'Free Donut'
}, {
  id: 8,
  name: 'Morning Brew',
  image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.8,
  reviews: 900,
  cuisine: ['Coffee', 'Breakfast'],
  deliveryTime: '10-25 min',
  deliveryFee: 1.99,
  isNew: false
}];
const topRatedRestaurants = [{
  id: 9,
  name: 'Royal India',
  image: 'https://images.unsplash.com/photo-1585937421612-70a008356f36?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.9,
  reviews: 1500,
  cuisine: ['Indian', 'Curry'],
  deliveryTime: '30-45 min',
  deliveryFee: 2.99,
  isNew: false
}, {
  id: 10,
  name: 'Pasta House',
  image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.8,
  reviews: 890,
  cuisine: ['Italian', 'Pasta'],
  deliveryTime: '25-40 min',
  deliveryFee: 1.49,
  isNew: false
}, {
  id: 11,
  name: 'Thai Spice',
  image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.9,
  reviews: 620,
  cuisine: ['Thai', 'Asian'],
  deliveryTime: '35-50 min',
  deliveryFee: 3.99,
  isNew: false
}, {
  id: 12,
  name: 'Mediterranean Grill',
  image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.7,
  reviews: 430,
  cuisine: ['Mediterranean', 'Healthy'],
  deliveryTime: '20-35 min',
  deliveryFee: 0.99,
  isNew: false
}];
const fastDeliveryRestaurants = [{
  id: 13,
  name: 'Quick Subs',
  image: 'https://images.unsplash.com/photo-1509722747741-0903d005d2eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.5,
  reviews: 320,
  cuisine: ['Sandwiches', 'Fast Food'],
  deliveryTime: '10-20 min',
  deliveryFee: 1.99,
  isNew: false
}, {
  id: 14,
  name: 'Bagel Bros',
  image: 'https://images.unsplash.com/photo-1585477281093-6c84180ea8fc?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.6,
  reviews: 210,
  cuisine: ['Breakfast', 'Bagels'],
  deliveryTime: '10-20 min',
  deliveryFee: 0.99,
  isNew: false
}, {
  id: 15,
  name: 'Smoothie King',
  image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.7,
  reviews: 180,
  cuisine: ['Smoothies', 'Healthy'],
  deliveryTime: '10-15 min',
  deliveryFee: 1.49,
  isNew: false
}, {
  id: 16,
  name: 'Wing Stop',
  image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.4,
  reviews: 540,
  cuisine: ['Wings', 'American'],
  deliveryTime: '15-25 min',
  deliveryFee: 2.99,
  isNew: false
}];
const newRestaurants = [{
  id: 17,
  name: 'Vegan Vibes',
  image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.8,
  reviews: 45,
  cuisine: ['Vegan', 'Healthy'],
  deliveryTime: '25-40 min',
  deliveryFee: 1.99,
  isNew: true
}, {
  id: 18,
  name: 'BBQ Pit',
  image: 'https://images.unsplash.com/photo-1529193591176-1dae03804411?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.6,
  reviews: 32,
  cuisine: ['BBQ', 'American'],
  deliveryTime: '30-45 min',
  deliveryFee: 3.99,
  isNew: true
}, {
  id: 19,
  name: 'Seafood Shack',
  image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.5,
  reviews: 28,
  cuisine: ['Seafood', 'Fish'],
  deliveryTime: '35-50 min',
  deliveryFee: 2.99,
  isNew: true
}, {
  id: 20,
  name: 'Soup Kitchen',
  image: 'https://images.unsplash.com/photo-1547592166-23acbe346499?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  rating: 4.7,
  reviews: 56,
  cuisine: ['Soup', 'Healthy'],
  deliveryTime: '20-35 min',
  deliveryFee: 1.49,
  isNew: true
}];
export function HomePage({
  onRestaurantClick
}: {
  onRestaurantClick: () => void;
}) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  return <div className="min-h-screen bg-cream-50 font-sans text-secondary-900">
      <Header />
      <Hero />

      <main className="pb-20">
        <FeaturedDeals />
        <CategoryFilter />
        <TrustStats />

        {/* Popular Restaurants */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-secondary-900 mb-2">
                Popular near you
              </h2>
              <p className="text-secondary-500">
                The best food from the best restaurants, delivered fast.
              </p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setIsFilterOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-white border border-secondary-200 rounded-full font-bold text-sm hover:border-primary-500 transition-colors">
                <Filter className="w-4 h-4" />
                Filters
              </button>
              <button className="hidden md:block text-primary-600 font-bold hover:text-primary-700 transition-colors">
                View all
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {restaurants.map((restaurant, index) => <div key={restaurant.id} onClick={onRestaurantClick}>
                <RestaurantCard {...restaurant} index={index} />
              </div>)}
          </div>
        </section>

        <PopularDishes />
        <CuisineCollections />
        <HowItWorks />

        {/* Top Rated Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-secondary-900 mb-2">
                Top Rated
              </h2>
              <p className="text-secondary-500">
                Highly recommended by the community.
              </p>
            </div>
            <button className="flex items-center gap-1 text-primary-600 font-bold hover:text-primary-700 transition-colors">
              See all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {topRatedRestaurants.map((restaurant, index) => <div key={restaurant.id} onClick={onRestaurantClick}>
                <RestaurantCard {...restaurant} index={index} />
              </div>)}
          </div>
        </section>

        {/* Fast Delivery Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-secondary-900 mb-2">
                Lightning Fast Delivery
              </h2>
              <p className="text-secondary-500">
                Get your food in under 20 minutes.
              </p>
            </div>
            <button className="flex items-center gap-1 text-primary-600 font-bold hover:text-primary-700 transition-colors">
              See all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {fastDeliveryRestaurants.map((restaurant, index) => <div key={restaurant.id} onClick={onRestaurantClick}>
                <RestaurantCard {...restaurant} index={index} />
              </div>)}
          </div>
        </section>

        {/* New Restaurants Section */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 mb-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-secondary-900 mb-2">
                New on CraveFeed
              </h2>
              <p className="text-secondary-500">Try something new today.</p>
            </div>
            <button className="flex items-center gap-1 text-primary-600 font-bold hover:text-primary-700 transition-colors">
              See all <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {newRestaurants.map((restaurant, index) => <div key={restaurant.id} onClick={onRestaurantClick}>
                <RestaurantCard {...restaurant} index={index} />
              </div>)}
          </div>
        </section>

        <DownloadApp />
      </main>

      <FilterPanel isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} onApply={filters => console.log(filters)} />

      {/* Footer Simple */}
      <footer className="bg-white border-t border-secondary-100 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black tracking-tighter text-primary-500">
                Crave
              </span>
              <span className="text-2xl font-black tracking-tighter text-secondary-900">
                Feed
              </span>
            </div>
            <div className="flex gap-8 text-sm text-secondary-500 font-medium">
              <a href="#" className="hover:text-primary-500 transition-colors">
                About
              </a>
              <a href="#" className="hover:text-primary-500 transition-colors">
                Restaurants
              </a>
              <a href="#" className="hover:text-primary-500 transition-colors">
                Careers
              </a>
              <a href="#" className="hover:text-primary-500 transition-colors">
                Privacy
              </a>
            </div>
            <p className="text-xs text-secondary-400">
              © 2024 CraveFeed Technologies Inc.
            </p>
          </div>
        </div>
      </footer>
    </div>;
}