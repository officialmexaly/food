import React from 'react';
import { Leaf, ShieldCheck, Thermometer, Truck, BarChart3, Settings, LogOut, BoxIcon } from 'lucide-react';
import { motion } from 'framer-motion';
const navItems = [{
  icon: Leaf,
  label: 'Sourcing',
  active: true
}, {
  icon: BoxIcon,
  label: 'Production',
  active: false
}, {
  icon: ShieldCheck,
  label: 'Quality Assurance',
  active: false
}, {
  icon: Thermometer,
  label: 'Cold Chain',
  active: false
}, {
  icon: Truck,
  label: 'Distribution',
  active: false
}, {
  icon: BarChart3,
  label: 'Reports',
  active: false
}];
export function Navigation() {
  return <nav className="fixed left-0 top-0 h-full w-64 bg-earth-900 text-natural-50 flex flex-col shadow-2xl z-50">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-harvest-500 rounded-full flex items-center justify-center shadow-lg">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold leading-none">
              Terra
            </h1>
            <span className="text-xs text-earth-100 opacity-80 uppercase tracking-wider">
              Organics
            </span>
          </div>
        </div>

        <ul className="space-y-2">
          {navItems.map(item => <li key={item.label}>
              <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${item.active ? 'bg-natural-50 text-earth-900 font-medium shadow-md' : 'text-earth-100 hover:bg-earth-800 hover:text-white'}`}>
                {item.active && <motion.div layoutId="activeNav" className="absolute left-0 top-0 w-1 h-full bg-harvest-500" initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} />}
                <item.icon className={`w-5 h-5 ${item.active ? 'text-harvest-500' : 'opacity-70 group-hover:opacity-100'}`} />
                <span className="relative z-10">{item.label}</span>
              </button>
            </li>)}
        </ul>
      </div>

      <div className="mt-auto p-8 border-t border-earth-800">
        <ul className="space-y-2">
          <li>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-earth-100 hover:text-white transition-colors rounded-lg hover:bg-earth-800">
              <Settings className="w-5 h-5 opacity-70" />
              <span>Settings</span>
            </button>
          </li>
          <li>
            <button className="w-full flex items-center gap-3 px-4 py-2 text-earth-100 hover:text-white transition-colors rounded-lg hover:bg-earth-800">
              <LogOut className="w-5 h-5 opacity-70" />
              <span>Sign Out</span>
            </button>
          </li>
        </ul>
        <div className="mt-6 flex items-center gap-3 pt-6 border-t border-earth-800/50">
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="User" className="w-10 h-10 rounded-full border-2 border-earth-800" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">Sarah Miller</span>
            <span className="text-xs text-earth-100 opacity-60">
              Quality Manager
            </span>
          </div>
        </div>
      </div>
    </nav>;
}