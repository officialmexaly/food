import React from 'react';
import { Star, ShieldCheck, Award, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
interface SupplierProfileProps {
  name: string;
  location: string;
  image: string;
  rating: number;
  badges: string[];
  type: string;
  delay?: number;
}
export function SupplierProfile({
  name,
  location,
  image,
  rating,
  badges,
  type,
  delay = 0
}: SupplierProfileProps) {
  return <motion.div initial={{
    opacity: 0,
    scale: 0.95
  }} animate={{
    opacity: 1,
    scale: 1
  }} transition={{
    duration: 0.4,
    delay
  }} whileHover={{
    y: -4,
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
  }} className="bg-white rounded-xl overflow-hidden shadow-lg shadow-earth-900/5 border border-stone-100 group">
      <div className="h-32 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
        <img src={image} alt={name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute bottom-3 left-4 z-20">
          <span className="inline-block px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-xs font-bold text-earth-900 mb-1">
            {type}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif font-bold text-xl text-earth-900">
            {name}
          </h3>
          <div className="flex items-center gap-1 bg-natural-50 px-2 py-1 rounded-md border border-natural-100">
            <Star className="w-3.5 h-3.5 text-harvest-500 fill-harvest-500" />
            <span className="text-sm font-bold text-earth-900">{rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-stone-500 text-sm mb-4">
          <MapPin className="w-4 h-4" />
          {location}
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {badges.map((badge, idx) => <div key={idx} className="flex items-center gap-1.5 text-xs font-medium text-fresh-600 bg-fresh-100 px-2.5 py-1 rounded-full">
              {idx === 0 ? <ShieldCheck className="w-3 h-3" /> : <Award className="w-3 h-3" />}
              {badge}
            </div>)}
        </div>
      </div>
    </motion.div>;
}