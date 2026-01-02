import React from 'react';
import { motion } from 'framer-motion';
import { Tractor, Factory, ClipboardCheck, Snowflake, Truck, MapPin } from 'lucide-react';
const steps = [{
  id: 1,
  title: 'Harvest',
  location: 'Green Valley Farms',
  time: 'Oct 24, 06:00 AM',
  icon: Tractor,
  status: 'completed'
}, {
  id: 2,
  title: 'Processing',
  location: 'Organic Hub Facility',
  time: 'Oct 24, 02:30 PM',
  icon: Factory,
  status: 'completed'
}, {
  id: 3,
  title: 'Quality Check',
  location: 'Lab #42',
  time: 'Oct 25, 09:15 AM',
  icon: ClipboardCheck,
  status: 'completed'
}, {
  id: 4,
  title: 'Cold Storage',
  location: 'Zone B (34°F)',
  time: 'Oct 25, 11:00 AM',
  icon: Snowflake,
  status: 'active'
}, {
  id: 5,
  title: 'Distribution',
  location: 'Pending Dispatch',
  time: 'Est. Oct 26',
  icon: Truck,
  status: 'pending'
}];
export function TraceabilityMap() {
  return <div className="w-full bg-white rounded-2xl shadow-xl shadow-earth-900/5 overflow-hidden border border-stone-100">
      <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-natural-50/50">
        <div>
          <h2 className="text-2xl font-serif font-bold text-earth-900">
            Farm to Fork Traceability
          </h2>
          <p className="text-stone-500 text-sm">
            Batch #ORG-2023-8842 • Honeycrisp Apples
          </p>
        </div>
        <button className="px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-earth-900 hover:bg-natural-50 transition-colors shadow-sm">
          View Full Report
        </button>
      </div>

      <div className="p-8 relative min-h-[300px] flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
        {/* Connecting Line */}
        <div className="absolute top-1/2 left-10 right-10 h-1 bg-stone-200 -translate-y-1/2 z-0 rounded-full" />
        <motion.div className="absolute top-1/2 left-10 h-1 bg-fresh-500 -translate-y-1/2 z-0 rounded-full" initial={{
        width: 0
      }} animate={{
        width: '65%'
      }} transition={{
        duration: 1.5,
        ease: 'easeInOut'
      }} />

        <div className="relative z-10 w-full flex justify-between items-start px-4">
          {steps.map((step, index) => {
          const isActive = step.status === 'active';
          const isCompleted = step.status === 'completed';
          const isPending = step.status === 'pending';
          return <motion.div key={step.id} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: index * 0.2
          }} className="flex flex-col items-center group cursor-pointer">
                <div className={`
                  w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-4 transition-all duration-300 relative
                  ${isCompleted ? 'bg-fresh-500 text-white' : ''}
                  ${isActive ? 'bg-white text-harvest-500 ring-4 ring-harvest-100 scale-110' : ''}
                  ${isPending ? 'bg-white text-stone-300 border-2 border-stone-200' : ''}
                `}>
                  <step.icon className={`w-8 h-8 ${isActive ? 'animate-pulse' : ''}`} />

                  {isCompleted && <div className="absolute -right-2 -top-2 bg-white rounded-full p-1 shadow-sm">
                      <div className="w-4 h-4 bg-fresh-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>}
                </div>

                <div className="text-center">
                  <h3 className={`font-serif font-bold text-lg ${isPending ? 'text-stone-400' : 'text-earth-900'}`}>
                    {step.title}
                  </h3>
                  <div className="flex flex-col items-center gap-1 mt-1">
                    <span className={`text-xs font-medium flex items-center gap-1 ${isPending ? 'text-stone-300' : 'text-stone-500'}`}>
                      <MapPin className="w-3 h-3" /> {step.location}
                    </span>
                    <span className={`text-xs ${isPending ? 'text-stone-300' : 'text-stone-400'}`}>
                      {step.time}
                    </span>
                  </div>
                </div>
              </motion.div>;
        })}
        </div>
      </div>
    </div>;
}