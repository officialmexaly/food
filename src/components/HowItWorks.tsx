import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, Truck } from 'lucide-react';
const steps = [{
  id: 1,
  title: 'Choose your food',
  description: 'Browse menus from the best restaurants in your area.',
  icon: Search,
  color: 'bg-blue-100 text-blue-600'
}, {
  id: 2,
  title: 'Add to cart',
  description: 'Customize your items and add them to your cart.',
  icon: ShoppingBag,
  color: 'bg-orange-100 text-orange-600'
}, {
  id: 3,
  title: 'Fast delivery',
  description: 'Track your order in real-time until it arrives.',
  icon: Truck,
  color: 'bg-green-100 text-green-600'
}];
export function HowItWorks() {
  return <section className="bg-white py-20 mb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-secondary-900 mb-4">
            How it works
          </h2>
          <p className="text-secondary-500 max-w-xl mx-auto text-lg">
            Ordering your favorite food has never been easier. Just 3 simple
            steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-secondary-100 -z-0" />

          {steps.map((step, index) => <motion.div key={step.id} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: index * 0.2
        }} className="flex flex-col items-center text-center relative z-10">
              <div className={`w-24 h-24 rounded-full ${step.color} flex items-center justify-center mb-6 shadow-lg`}>
                <step.icon className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-secondary-900 mb-3">
                {step.title}
              </h3>
              <p className="text-secondary-500 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>)}
        </div>
      </div>
    </section>;
}