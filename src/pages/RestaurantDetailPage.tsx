import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, Bike, Info } from 'lucide-react';
import { MenuItemModal } from '../components/MenuItemModal';
import { useCart } from '../hooks/useCart';
const menuCategories = [{
  id: 'popular',
  name: 'Popular Items'
}, {
  id: 'mains',
  name: 'Mains'
}, {
  id: 'sides',
  name: 'Sides'
}, {
  id: 'drinks',
  name: 'Drinks'
}];
const menuItems = [{
  id: 101,
  name: 'Classic Cheeseburger',
  description: 'Quarter pounder beef patty with cheddar cheese, lettuce, tomato, and special sauce.',
  price: 12.99,
  image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'popular',
  customizations: {
    sizes: [{
      name: 'Regular',
      price: 0
    }, {
      name: 'Double',
      price: 4
    }],
    addons: [{
      name: 'Bacon',
      price: 2
    }, {
      name: 'Extra Cheese',
      price: 1.5
    }]
  }
}, {
  id: 102,
  name: 'Crispy Chicken Sandwich',
  description: 'Fried chicken breast with pickles and mayo on a brioche bun.',
  price: 11.99,
  image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'mains',
  customizations: {
    sizes: [{
      name: 'Regular',
      price: 0
    }, {
      name: 'Spicy',
      price: 0.5
    }],
    addons: [{
      name: 'Cheese',
      price: 1.5
    }]
  }
}, {
  id: 103,
  name: 'Loaded Fries',
  description: 'Crispy fries topped with melted cheese, bacon bits, and green onions.',
  price: 6.99,
  image: 'https://images.unsplash.com/photo-1573080496987-a199f8cd75ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  category: 'sides',
  customizations: {
    sizes: [{
      name: 'Regular',
      price: 0
    }, {
      name: 'Large',
      price: 2
    }],
    addons: [{
      name: 'Ranch Dip',
      price: 0.5
    }]
  }
}];
export function RestaurantDetailPage({
  onBack
}: {
  onBack: () => void;
}) {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('popular');
  const {
    cartTotal,
    setIsCartOpen
  } = useCart();
  return <div className="min-h-screen bg-secondary-50 pb-24">
      {/* Header Image */}
      <div className="relative h-64 md:h-80">
        <img src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Restaurant Cover" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button onClick={onBack} className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      {/* Restaurant Info */}
      <div className="max-w-4xl mx-auto px-4 -mt-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-black text-secondary-900 mb-2">
                Burger King
              </h1>
              <div className="flex items-center gap-2 text-sm text-secondary-500">
                <span className="font-bold text-secondary-900">
                  Burgers • American • Fast Food
                </span>
                <span>•</span>
                <span>$$</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded-lg mb-2">
                <span className="font-bold text-green-700">4.5</span>
                <Star className="w-4 h-4 fill-green-700 text-green-700" />
              </div>
              <span className="text-xs text-secondary-500">200+ ratings</span>
            </div>
          </div>

          <div className="flex gap-6 pt-4 border-t border-secondary-100">
            <div className="flex items-center gap-2 text-sm text-secondary-600">
              <Clock className="w-4 h-4" />
              <span>15-25 min</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-secondary-600">
              <Bike className="w-4 h-4" />
              <span>$0.99 delivery</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-secondary-600">
              <Info className="w-4 h-4" />
              <span>More info</span>
            </div>
          </div>
        </div>

        {/* Menu Categories */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar mb-8 sticky top-20 z-20 bg-secondary-50 py-2">
          {menuCategories.map(cat => <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-colors ${activeCategory === cat.id ? 'bg-secondary-900 text-white shadow-lg' : 'bg-white text-secondary-600 hover:bg-secondary-100'}`}>
              {cat.name}
            </button>)}
        </div>

        {/* Menu Items */}
        <div className="space-y-8">
          <h2 className="text-xl font-bold text-secondary-900">
            Popular Items
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {menuItems.map(item => <div key={item.id} onClick={() => setSelectedItem(item)} className="bg-white p-4 rounded-xl shadow-sm border border-secondary-100 flex gap-4 cursor-pointer hover:border-primary-500 transition-colors group">
                <div className="flex-1">
                  <h3 className="font-bold text-secondary-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-secondary-500 line-clamp-2 mb-3">
                    {item.description}
                  </p>
                  <span className="font-bold text-secondary-900">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <div className="w-28 h-28 rounded-lg overflow-hidden shrink-0 relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <button className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-primary-500">
                    <div className="text-xl font-bold leading-none">+</div>
                  </button>
                </div>
              </div>)}
          </div>
        </div>
      </div>

      {/* Floating Cart Button */}
      {cartTotal > 0 && <div className="fixed bottom-6 left-0 right-0 px-4 z-30">
          <button onClick={() => setIsCartOpen(true)} className="max-w-4xl mx-auto w-full bg-primary-500 text-white p-4 rounded-xl shadow-xl shadow-primary-500/30 flex justify-between items-center font-bold hover:bg-primary-600 transition-transform hover:scale-[1.02]">
            <div className="flex items-center gap-2">
              <span className="bg-white/20 px-2 py-1 rounded text-sm">
                3 items
              </span>
            </div>
            <span>View Cart</span>
            <span>${cartTotal.toFixed(2)}</span>
          </button>
        </div>}

      <MenuItemModal item={selectedItem} isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} />
    </div>;
}