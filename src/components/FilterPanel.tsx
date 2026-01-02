import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Filter, ChevronDown, ChevronUp } from 'lucide-react';
interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
}
export function FilterPanel({
  isOpen,
  onClose,
  onApply
}: FilterPanelProps) {
  const [priceRange, setPriceRange] = useState<string[]>([]);
  const [rating, setRating] = useState<number | null>(null);
  const [dietary, setDietary] = useState<string[]>([]);
  const [sort, setSort] = useState('popular');
  const togglePrice = (price: string) => {
    setPriceRange(prev => prev.includes(price) ? prev.filter(p => p !== price) : [...prev, price]);
  };
  const toggleDietary = (option: string) => {
    setDietary(prev => prev.includes(option) ? prev.filter(d => d !== option) : [...prev, option]);
  };
  const clearFilters = () => {
    setPriceRange([]);
    setRating(null);
    setDietary([]);
    setSort('popular');
  };
  return <AnimatePresence>
      {isOpen && <>
          {/* Backdrop */}
          <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden" />

          {/* Panel */}
          <motion.div initial={{
        x: '-100%'
      }} animate={{
        x: 0
      }} exit={{
        x: '-100%'
      }} transition={{
        type: 'spring',
        damping: 25,
        stiffness: 200
      }} className="fixed left-0 top-0 bottom-0 w-80 bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-secondary-900 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-secondary-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-secondary-500" />
                </button>
              </div>

              {/* Sort By */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-secondary-900 mb-4 uppercase tracking-wider">
                  Sort By
                </h3>
                <div className="space-y-2">
                  {[{
                id: 'popular',
                label: 'Most Popular'
              }, {
                id: 'rating',
                label: 'Highest Rated'
              }, {
                id: 'delivery',
                label: 'Fastest Delivery'
              }, {
                id: 'price_low',
                label: 'Price: Low to High'
              }].map(option => <label key={option.id} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${sort === option.id ? 'border-primary-500' : 'border-secondary-300 group-hover:border-primary-400'}`}>
                        {sort === option.id && <div className="w-2.5 h-2.5 bg-primary-500 rounded-full" />}
                      </div>
                      <input type="radio" name="sort" className="hidden" checked={sort === option.id} onChange={() => setSort(option.id)} />
                      <span className={`text-sm ${sort === option.id ? 'text-secondary-900 font-medium' : 'text-secondary-600'}`}>
                        {option.label}
                      </span>
                    </label>)}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-secondary-900 mb-4 uppercase tracking-wider">
                  Price Range
                </h3>
                <div className="flex gap-2">
                  {['$', '$$', '$$$', '$$$$'].map(price => <button key={price} onClick={() => togglePrice(price)} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${priceRange.includes(price) ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20' : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'}`}>
                      {price}
                    </button>)}
                </div>
              </div>

              {/* Rating */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-secondary-900 mb-4 uppercase tracking-wider">
                  Rating
                </h3>
                <div className="flex gap-2">
                  {[{
                val: 4.5,
                label: '4.5+'
              }, {
                val: 4.0,
                label: '4.0+'
              }, {
                val: 3.5,
                label: '3.5+'
              }].map(opt => <button key={opt.val} onClick={() => setRating(rating === opt.val ? null : opt.val)} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${rating === opt.val ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20' : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'}`}>
                      {opt.label}
                    </button>)}
                </div>
              </div>

              {/* Dietary */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-secondary-900 mb-4 uppercase tracking-wider">
                  Dietary
                </h3>
                <div className="space-y-3">
                  {['Vegetarian', 'Vegan', 'Gluten-Free', 'Halal'].map(option => <label key={option} className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${dietary.includes(option) ? 'bg-primary-500 border-primary-500' : 'border-secondary-300 group-hover:border-primary-400'}`}>
                          {dietary.includes(option) && <div className="w-2.5 h-2.5 bg-white rounded-sm" />}
                        </div>
                        <input type="checkbox" className="hidden" checked={dietary.includes(option)} onChange={() => toggleDietary(option)} />
                        <span className={`text-sm ${dietary.includes(option) ? 'text-secondary-900 font-medium' : 'text-secondary-600'}`}>
                          {option}
                        </span>
                      </label>)}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4 border-t border-secondary-100">
                <button onClick={clearFilters} className="flex-1 py-3 text-secondary-600 font-bold text-sm hover:text-secondary-900 transition-colors">
                  Clear All
                </button>
                <button onClick={() => {
              onApply({
                priceRange,
                rating,
                dietary,
                sort
              });
              onClose();
            }} className="flex-[2] py-3 bg-primary-500 text-white rounded-xl font-bold text-sm hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/20">
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
}