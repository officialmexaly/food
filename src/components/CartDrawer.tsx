import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../hooks/useCart';
interface CartDrawerProps {
  onCheckout: () => void;
}
export function CartDrawer({
  onCheckout
}: CartDrawerProps) {
  const {
    items,
    removeItem,
    updateQuantity,
    cartTotal,
    isCartOpen,
    setIsCartOpen
  } = useCart();
  const deliveryFee = 2.99;
  const serviceFee = cartTotal * 0.1;
  const total = cartTotal + deliveryFee + serviceFee;
  return <AnimatePresence>
      {isCartOpen && <>
          <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={() => setIsCartOpen(false)} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50" />
          <motion.div initial={{
        x: '100%'
      }} animate={{
        x: 0
      }} exit={{
        x: '100%'
      }} transition={{
        type: 'spring',
        damping: 25,
        stiffness: 200
      }} className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-secondary-100 flex justify-between items-center bg-white">
              <h2 className="text-xl font-black text-secondary-900 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Your Cart
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-secondary-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-secondary-500" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-secondary-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-secondary-900">
                      Your cart is empty
                    </h3>
                    <p className="text-secondary-500">
                      Add some delicious food to get started!
                    </p>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="px-6 py-3 bg-primary-500 text-white rounded-xl font-bold text-sm hover:bg-primary-600 transition-colors">
                    Browse Restaurants
                  </button>
                </div> : <div className="space-y-6">
                  {items.map(item => <motion.div layout key={item.id} className="flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold text-secondary-900">
                            {item.name}
                          </h3>
                          <span className="font-bold text-secondary-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-secondary-500 mb-3">
                          {item.customizations.size && `${item.customizations.size}, `}
                          {item.customizations.addons.join(', ')}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 bg-secondary-50 rounded-lg p-1">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded bg-white shadow-sm flex items-center justify-center hover:bg-secondary-100">
                              <Minus className="w-3 h-3 text-secondary-600" />
                            </button>
                            <span className="text-sm font-bold w-3 text-center">
                              {item.quantity}
                            </span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded bg-white shadow-sm flex items-center justify-center hover:bg-secondary-100">
                              <Plus className="w-3 h-3 text-secondary-600" />
                            </button>
                          </div>
                          <button onClick={() => removeItem(item.id)} className="text-xs font-medium text-red-500 hover:text-red-600 flex items-center gap-1">
                            <Trash2 className="w-3 h-3" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.div>)}
                </div>}
            </div>

            {/* Footer */}
            {items.length > 0 && <div className="p-6 border-t border-secondary-100 bg-secondary-50">
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm text-secondary-600">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-secondary-600">
                    <span>Delivery Fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-secondary-600">
                    <span>Service Fee</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-black text-secondary-900 pt-2 border-t border-secondary-200">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button onClick={() => {
            setIsCartOpen(false);
            onCheckout();
          }} className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2 group">
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>}
          </motion.div>
        </>}
    </AnimatePresence>;
}