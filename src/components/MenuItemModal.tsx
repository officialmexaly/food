import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  customizations?: {
    sizes?: {
      name: string;
      price: number;
    }[];
    addons?: {
      name: string;
      price: number;
    }[];
  };
}
interface MenuItemModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
}
export function MenuItemModal({
  item,
  isOpen,
  onClose
}: MenuItemModalProps) {
  const {
    addItem
  } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>(item?.customizations?.sizes?.[0]?.name || '');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [instructions, setInstructions] = useState('');
  if (!item) return null;
  const basePrice = item.price;
  const sizePrice = item.customizations?.sizes?.find(s => s.name === selectedSize)?.price || 0;
  const addonsPrice = item.customizations?.addons?.filter(a => selectedAddons.includes(a.name)).reduce((sum, a) => sum + a.price, 0) || 0;
  const totalPrice = (basePrice + sizePrice + addonsPrice) * quantity;
  const handleAddToCart = () => {
    addItem({
      menuItemId: item.id,
      name: item.name,
      price: basePrice + sizePrice + addonsPrice,
      quantity,
      image: item.image,
      customizations: {
        size: selectedSize,
        addons: selectedAddons,
        instructions
      }
    });
    onClose();
    setQuantity(1);
    setSelectedAddons([]);
    setInstructions('');
  };
  return <AnimatePresence>
      {isOpen && <>
          <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" />
          <motion.div initial={{
        opacity: 0,
        scale: 0.95,
        y: 20
      }} animate={{
        opacity: 1,
        scale: 1,
        y: 0
      }} exit={{
        opacity: 0,
        scale: 0.95,
        y: 20
      }} className="fixed inset-0 m-auto max-w-lg h-[85vh] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col">
            {/* Header Image */}
            <div className="relative h-64 shrink-0">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                <X className="w-5 h-5 text-secondary-900" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-black text-secondary-900 mb-2">
                  {item.name}
                </h2>
                <p className="text-secondary-500 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Size Selector */}
              {item.customizations?.sizes && <div className="mb-8">
                  <h3 className="text-sm font-bold text-secondary-900 mb-3 uppercase tracking-wider">
                    Size
                  </h3>
                  <div className="space-y-2">
                    {item.customizations.sizes.map(size => <label key={size.name} className="flex items-center justify-between p-3 rounded-xl border border-secondary-200 cursor-pointer hover:border-primary-500 transition-colors">
                        <div className="flex items-center gap-3">
                          <input type="radio" name="size" checked={selectedSize === size.name} onChange={() => setSelectedSize(size.name)} className="w-4 h-4 text-primary-500 focus:ring-primary-500" />
                          <span className="font-medium text-secondary-900">
                            {size.name}
                          </span>
                        </div>
                        {size.price > 0 && <span className="text-secondary-500">
                            +{size.price.toFixed(2)}
                          </span>}
                      </label>)}
                  </div>
                </div>}

              {/* Add-ons */}
              {item.customizations?.addons && <div className="mb-8">
                  <h3 className="text-sm font-bold text-secondary-900 mb-3 uppercase tracking-wider">
                    Add-ons
                  </h3>
                  <div className="space-y-2">
                    {item.customizations.addons.map(addon => <label key={addon.name} className="flex items-center justify-between p-3 rounded-xl border border-secondary-200 cursor-pointer hover:border-primary-500 transition-colors">
                        <div className="flex items-center gap-3">
                          <input type="checkbox" checked={selectedAddons.includes(addon.name)} onChange={e => {
                    if (e.target.checked) {
                      setSelectedAddons([...selectedAddons, addon.name]);
                    } else {
                      setSelectedAddons(selectedAddons.filter(a => a !== addon.name));
                    }
                  }} className="w-4 h-4 rounded text-primary-500 focus:ring-primary-500" />
                          <span className="font-medium text-secondary-900">
                            {addon.name}
                          </span>
                        </div>
                        <span className="text-secondary-500">
                          +{addon.price.toFixed(2)}
                        </span>
                      </label>)}
                  </div>
                </div>}

              {/* Special Instructions */}
              <div className="mb-8">
                <h3 className="text-sm font-bold text-secondary-900 mb-3 uppercase tracking-wider">
                  Special Instructions
                </h3>
                <textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="e.g. No onions, sauce on side..." className="w-full p-4 rounded-xl border border-secondary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none resize-none h-24 text-sm" />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-secondary-100 bg-white shrink-0">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-4 bg-secondary-100 rounded-full p-1">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-secondary-50 transition-colors disabled:opacity-50" disabled={quantity <= 1}>
                    <Minus className="w-4 h-4 text-secondary-900" />
                  </button>
                  <span className="font-bold text-lg w-4 text-center">
                    {quantity}
                  </span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-secondary-50 transition-colors">
                    <Plus className="w-4 h-4 text-secondary-900" />
                  </button>
                </div>
                <div className="flex-1 text-right">
                  <span className="text-2xl font-black text-secondary-900">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <button onClick={handleAddToCart} className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
}