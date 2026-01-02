import React, { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { RestaurantDetailPage } from './pages/RestaurantDetailPage';
import { CheckoutFlow } from './pages/CheckoutFlow';
import { OrderTracking } from './components/OrderTracking';
import { CartProvider } from './hooks/useCart';
import { CartDrawer } from './components/CartDrawer';
type ViewState = 'home' | 'restaurant' | 'checkout' | 'tracking';
export function App() {
  const [view, setView] = useState<ViewState>('home');
  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomePage onRestaurantClick={() => setView('restaurant')} />;
      case 'restaurant':
        return <RestaurantDetailPage onBack={() => setView('home')} />;
      case 'checkout':
        return <CheckoutFlow onBack={() => setView('restaurant')} onSuccess={() => setView('tracking')} />;
      case 'tracking':
        return <OrderTracking />;
      default:
        return <HomePage onRestaurantClick={() => setView('restaurant')} />;
    }
  };
  return <CartProvider>
      {renderView()}
      <CartDrawer onCheckout={() => setView('checkout')} />
    </CartProvider>;
}