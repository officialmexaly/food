import React from 'react';
import { Star, Clock, Bike } from 'lucide-react';
import { motion } from 'framer-motion';
interface RestaurantCardProps {
  name: string;
  image: string;
  rating: number;
  reviews: number;
  cuisine: string[];
  deliveryTime: string;
  deliveryFee: string | number;
  isNew?: boolean;
  promo?: string;
  index: number;
}
export function RestaurantCard({
  name,
  image,
  rating,
  reviews,
  cuisine,
  deliveryTime,
  deliveryFee,
  isNew,
  promo,
  index
}: RestaurantCardProps) {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    delay: index * 0.1
  }} whileHover={{
    y: -5
  }} className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative aspect-[16/10] mb-4 overflow-hidden rounded-2xl">
        <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {isNew && <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
              New
            </span>}
          {promo && <span className="bg-primary-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
              {promo}
            </span>}
        </div>

        {/* Delivery Time Badge (Bottom Right) */}
        <div className="absolute bottom-3 right-3 bg-white px-2 py-1 rounded-lg shadow-md flex items-center gap-1 text-xs font-bold text-secondary-900">
          <Clock className="w-3 h-3" />
          {deliveryTime}
        </div>
      </div>

      {/* Content */}
      <div>
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-lg text-secondary-900 leading-tight group-hover:text-primary-600 transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1 bg-secondary-100 px-1.5 py-0.5 rounded-md">
            <span className="text-xs font-bold text-secondary-900">
              {rating}
            </span>
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-secondary-500 mb-2">
          <span>{cuisine.join(' • ')}</span>
          <span>•</span>
          <span>({reviews}+)</span>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5 text-secondary-600">
            <Bike className="w-4 h-4" />
            <span>
              {typeof deliveryFee === 'number' ? `$${deliveryFee.toFixed(2)} delivery` : deliveryFee}
            </span>
          </div>
        </div>
      </div>
    </motion.div>;
}