import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChefHat, Truck, MapPin, Phone, MessageSquare } from 'lucide-react';
const steps = [{
  id: 1,
  label: 'Order Confirmed',
  icon: Check,
  time: '10:30 AM'
}, {
  id: 2,
  label: 'Preparing',
  icon: ChefHat,
  time: '10:35 AM'
}, {
  id: 3,
  label: 'Out for Delivery',
  icon: Truck,
  time: '10:55 AM'
}, {
  id: 4,
  label: 'Delivered',
  icon: MapPin,
  time: '11:15 AM'
}];
export function OrderTracking() {
  const [currentStep, setCurrentStep] = useState(1);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => prev < 3 ? prev + 1 : prev);
    }, 3000);
    return () => clearInterval(timer);
  }, []);
  return <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
        {/* Map Placeholder */}
        <div className="h-64 bg-secondary-100 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80')] bg-cover opacity-50" />
          <motion.div animate={{
          y: [0, -10, 0]
        }} transition={{
          repeat: Infinity,
          duration: 2
        }} className="relative z-10 bg-primary-500 text-white p-3 rounded-full shadow-lg">
            <Truck className="w-8 h-8" />
          </motion.div>
        </div>

        <div className="p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-black text-secondary-900 mb-1">
                Arriving in 15 mins
              </h2>
              <p className="text-secondary-500">Latest arrival by 11:20 AM</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-primary-500">Order #8821</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative mb-12">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-secondary-100 -translate-y-1/2 rounded-full" />
            <motion.div className="absolute top-1/2 left-0 h-1 bg-primary-500 -translate-y-1/2 rounded-full" initial={{
            width: '0%'
          }} animate={{
            width: `${currentStep / (steps.length - 1) * 100}%`
          }} transition={{
            duration: 0.5
          }} />

            <div className="relative flex justify-between">
              {steps.map((step, index) => {
              const isActive = index <= currentStep;
              const isCurrent = index === currentStep;
              const Icon = step.icon;
              return <div key={step.id} className="flex flex-col items-center gap-2">
                    <motion.div initial={false} animate={{
                  scale: isCurrent ? 1.2 : 1,
                  backgroundColor: isActive ? '#F97316' : '#FFFFFF',
                  borderColor: isActive ? '#F97316' : '#E2E8F0'
                }} className={`w-10 h-10 rounded-full border-2 flex items-center justify-center z-10 transition-colors ${isActive ? 'text-white' : 'text-secondary-400'}`}>
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <span className={`text-xs font-bold ${isActive ? 'text-secondary-900' : 'text-secondary-400'}`}>
                      {step.label}
                    </span>
                    <span className="text-[10px] text-secondary-400">
                      {step.time}
                    </span>
                  </div>;
            })}
            </div>
          </div>

          {/* Driver Info */}
          <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-2xl">
            <div className="flex items-center gap-4">
              <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Driver" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h3 className="font-bold text-secondary-900">Michael R.</h3>
                <p className="text-xs text-secondary-500">
                  Your Driver • 4.9 ★
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-secondary-900 hover:bg-secondary-100 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-primary-500 shadow-sm flex items-center justify-center text-white hover:bg-primary-600 transition-colors">
                <Phone className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>;
}