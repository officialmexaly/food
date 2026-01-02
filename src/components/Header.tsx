import React, { useEffect, useState } from 'react';
import { MapPin, ShoppingBag, Menu, Search, User } from 'lucide-react';
import { motion, useScroll } from 'framer-motion';
import { useCart } from '../hooks/useCart';
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const {
    scrollY
  } = useScroll();
  const {
    itemCount,
    setIsCartOpen
  } = useCart();
  useEffect(() => {
    return scrollY.onChange(latest => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);
  return <motion.header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Left: Logo & Mobile Menu */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-black/5 rounded-full lg:hidden">
            <Menu className="w-6 h-6 text-secondary-900" />
          </button>
          <div className="flex items-center gap-1">
            <span className="text-2xl font-black tracking-tighter text-primary-500">
              Crave
            </span>
            <span className="text-2xl font-black tracking-tighter text-secondary-900">
              Feed
            </span>
          </div>
        </div>

        {/* Center: Location & Search (Desktop) */}
        <div className={`hidden lg:flex items-center gap-4 transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="flex items-center gap-2 bg-secondary-100 px-4 py-2 rounded-full text-sm font-medium text-secondary-900">
            <MapPin className="w-4 h-4 text-primary-500" />
            <span>New York, NY</span>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-400" />
            <input type="text" placeholder="Search for food..." className="w-full bg-secondary-100 pl-10 pr-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20" />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full hover:bg-black/5 font-medium text-sm transition-colors">
            <User className="w-4 h-4" />
            Sign In
          </button>
          <button onClick={() => setIsCartOpen(true)} className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-colors shadow-lg shadow-primary-500/20">
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden md:inline">Cart • {itemCount}</span>
          </button>
        </div>
      </div>
    </motion.header>;
}