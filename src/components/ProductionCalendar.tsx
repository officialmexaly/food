import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const dates = [23, 24, 25, 26, 27, 28, 29];
const events = [{
  id: 1,
  title: 'Organic Wheat Harvest',
  time: '06:00 AM',
  type: 'harvest',
  day: 24,
  duration: 4
}, {
  id: 2,
  title: 'Quality Audit: Zone A',
  time: '10:00 AM',
  type: 'audit',
  day: 25,
  duration: 2
}, {
  id: 3,
  title: 'Cold Chain Maintenance',
  time: '02:00 PM',
  type: 'maintenance',
  day: 26,
  duration: 3
}, {
  id: 4,
  title: 'Supplier Meeting',
  time: '11:30 AM',
  type: 'meeting',
  day: 27,
  duration: 1.5
}, {
  id: 5,
  title: 'Distribution Dispatch',
  time: '08:00 AM',
  type: 'dispatch',
  day: 28,
  duration: 2
}];
export function ProductionCalendar() {
  const [view, setView] = useState<'week' | 'month'>('week');
  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'harvest':
        return 'bg-fresh-100 text-fresh-700 border-l-4 border-fresh-500';
      case 'audit':
        return 'bg-harvest-100 text-harvest-700 border-l-4 border-harvest-500';
      case 'maintenance':
        return 'bg-stone-100 text-stone-600 border-l-4 border-stone-400';
      case 'dispatch':
        return 'bg-earth-100 text-earth-800 border-l-4 border-earth-600';
      default:
        return 'bg-natural-100 text-earth-900 border-l-4 border-earth-400';
    }
  };
  return <div className="bg-white rounded-xl shadow-lg shadow-earth-900/5 border border-stone-100 overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-stone-100 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-natural-50 rounded-lg text-earth-900">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <h2 className="font-serif font-bold text-xl text-earth-900">
            Production Schedule
          </h2>
        </div>

        <div className="flex bg-natural-50 p-1 rounded-lg border border-natural-100">
          <button onClick={() => setView('week')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${view === 'week' ? 'bg-white text-earth-900 shadow-sm' : 'text-stone-500 hover:text-earth-900'}`}>
            Week
          </button>
          <button onClick={() => setView('month')} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${view === 'month' ? 'bg-white text-earth-900 shadow-sm' : 'text-stone-500 hover:text-earth-900'}`}>
            Month
          </button>
        </div>
      </div>

      <div className="p-4 bg-natural-50/30 flex items-center justify-between border-b border-stone-100">
        <button className="p-1 hover:bg-white rounded-full transition-colors text-stone-500">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-medium text-earth-900">October 2023</span>
        <button className="p-1 hover:bg-white rounded-full transition-colors text-stone-500">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-7 gap-2 mb-4">
          {days.map((day, i) => <div key={day} className="text-center">
              <div className="text-xs font-medium text-stone-400 uppercase mb-2">
                {day}
              </div>
              <div className={`text-sm font-bold w-8 h-8 mx-auto flex items-center justify-center rounded-full ${dates[i] === 25 ? 'bg-earth-900 text-white' : 'text-earth-900'}`}>
                {dates[i]}
              </div>
            </div>)}
        </div>

        <div className="space-y-3 mt-4">
          <AnimatePresence>
            {events.map((event, index) => <motion.div key={event.id} initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: index * 0.1
          }} whileHover={{
            scale: 1.02
          }} className={`p-3 rounded-r-lg text-sm ${getTypeStyles(event.type)} cursor-pointer`}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold">{event.title}</span>
                  <span className="text-xs opacity-75">{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-xs opacity-80">
                  <span>{event.duration}h duration</span>
                </div>
              </motion.div>)}
          </AnimatePresence>
        </div>
      </div>

      <div className="p-4 border-t border-stone-100 bg-natural-50/30">
        <button className="w-full py-2 border-2 border-dashed border-stone-300 rounded-lg text-stone-500 text-sm font-medium hover:border-earth-400 hover:text-earth-900 transition-colors">
          + Add Event
        </button>
      </div>
    </div>;
}