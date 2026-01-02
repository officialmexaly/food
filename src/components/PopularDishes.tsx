import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Star } from 'lucide-react';
import { useCart } from '../hooks/useCart';
const dishes = [{
  id: 201,
  name: 'Spicy Tuna Roll',
  restaurant: 'Sushi Master',
  price: 12.99,
  rating: 4.8,
  image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 202,
  name: 'Double Cheeseburger',
  restaurant: 'Burger King',
  price: 14.99,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 203,
  name: 'Pepperoni Pizza',
  restaurant: 'Pizza Paradise',
  price: 18.99,
  rating: 4.7,
  image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 204,
  name: 'Chicken Pad Thai',
  restaurant: 'Thai Spice',
  price: 15.99,
  rating: 4.9,
  image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 205,
  name: 'Avocado Toast',
  restaurant: 'Green Bowl',
  price: 11.99,
  rating: 4.5,
  image: 'https://images.unsplash.com/photo-1588137372308-15f75323ca8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 206,
  name: 'Beef Tacos',
  restaurant: 'Taco Fiesta',
  price: 13.99,
  rating: 4.7,
  image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 207,
  name: 'Chocolate Lava Cake',
  restaurant: 'Sweet Tooth',
  price: 8.99,
  rating: 4.9,
  image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}, {
  id: 208,
  name: 'Acai Bowl',
  restaurant: 'Smoothie King',
  price: 10.99,
  rating: 4.6,
  image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
}];
export function PopularDishes() {
  const {
    addItem
  } = useCart();
  return <section className="max-w-7xl mx-auto px-4 md:px-6 mb-20">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-black text-secondary-900 mb-2">
          Trending Dishes
        </h2>
        <p className="text-secondary-500">
          Most ordered items in your area right now.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dishes.map((dish, index) => <motion.div key={dish.id} initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        delay: index * 0.05
      }} className="group bg-white rounded-2xl p-3 shadow-sm hover:shadow-md transition-all border border-secondary-100 hover:border-primary-200">
            <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
              <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <button onClick={() => addItem({
            menuItemId: dish.id,
            name: dish.name,
            price: dish.price,
            quantity: 1,
            image: dish.image,
            customizations: {
              addons: []
            }
          })} className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-primary-500 hover:bg-primary-500 hover:text-white transition-colors">
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div>
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-secondary-900 line-clamp-1 group-hover:text-primary-600 transition-colors">
                  {dish.name}
                </h3>
                <div className="flex items-center gap-1 text-xs font-bold bg-secondary-100 px-1.5 py-0.5 rounded">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  {dish.rating}
                </div>
              </div>
              <p className="text-xs text-secondary-500 mb-2">
                {dish.restaurant}
              </p>
              <span className="font-black text-secondary-900">
                ${dish.price}
              </span>
            </div>
          </motion.div>)}
      </div>
    </section>;
}