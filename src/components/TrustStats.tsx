import React from 'react';
import { Store, ShoppingBag, Star, Clock } from 'lucide-react';
const stats = [{
  label: '10,000+ Restaurants',
  icon: Store
}, {
  label: '50,000+ Orders Daily',
  icon: ShoppingBag
}, {
  label: '4.8★ Average Rating',
  icon: Star
}, {
  label: '25 Min Avg Delivery',
  icon: Clock
}];
export function TrustStats() {
  return <section className="max-w-7xl mx-auto px-4 md:px-6 mb-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => <div key={index} className="bg-white p-4 rounded-xl border border-secondary-100 flex flex-col items-center text-center gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-primary-50 rounded-full flex items-center justify-center text-primary-500 mb-1">
              <stat.icon className="w-5 h-5" />
            </div>
            <span className="font-bold text-secondary-900 text-sm md:text-base">
              {stat.label}
            </span>
          </div>)}
      </div>
    </section>;
}