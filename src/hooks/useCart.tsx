import React, { useEffect, useState, createContext, useContext } from 'react';
export type CartItem = {
  id: string;
  menuItemId: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  customizations: {
    size?: string;
    addons: string[];
    instructions?: string;
  };
};
type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
};
const CartContext = createContext<CartContextType | undefined>(undefined);
export function CartProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cravefeed_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
  }, []);
  // Save cart to local storage on change
  useEffect(() => {
    localStorage.setItem('cravefeed_cart', JSON.stringify(items));
  }, [items]);
  const addItem = (newItem: Omit<CartItem, 'id'>) => {
    setItems(prev => {
      // Check if identical item exists
      const existingItemIndex = prev.findIndex(item => item.menuItemId === newItem.menuItemId && JSON.stringify(item.customizations) === JSON.stringify(newItem.customizations));
      if (existingItemIndex > -1) {
        const newItems = [...prev];
        newItems[existingItemIndex].quantity += newItem.quantity;
        return newItems;
      }
      return [...prev, {
        ...newItem,
        id: Math.random().toString(36).substr(2, 9)
      }];
    });
    setIsCartOpen(true);
  };
  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };
  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    setItems(prev => prev.map(item => item.id === id ? {
      ...item,
      quantity
    } : item));
  };
  const clearCart = () => {
    setItems([]);
  };
  const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  return <CartContext.Provider value={{
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    cartTotal,
    itemCount,
    isCartOpen,
    setIsCartOpen
  }}>
      {children}
    </CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}