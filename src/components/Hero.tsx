import React from 'react';
import { MapPin, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
export function Hero() {
  return <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-100/50 to-transparent -z-10 rounded-l-full opacity-60" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-200/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }}>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-secondary-900 leading-[1.1] mb-6 tracking-tight">
            Order delivery <br />
            <span className="text-primary-500">near you.</span>
          </h1>
          <p className="text-lg text-secondary-600 mb-8 max-w-md leading-relaxed">
            Your favorite local restaurants and fast food chains, delivered to
            your door in minutes.
          </p>

          <div className="bg-white p-2 rounded-full shadow-soft flex items-center max-w-lg border border-secondary-100">
            <div className="pl-4 pr-2 text-secondary-400">
              <MapPin className="w-5 h-5" />
            </div>
            <input type="text" placeholder="Enter delivery address" className="flex-1 py-3 text-secondary-900 placeholder:text-secondary-400 focus:outline-none bg-transparent" />
            <div className="hidden md:flex items-center gap-2 px-4 border-l border-secondary-100 text-secondary-500 text-sm font-medium">
              <Clock className="w-4 h-4" />
              <span>Deliver now</span>
            </div>
            <button className="bg-secondary-900 hover:bg-black text-white px-6 py-3 rounded-full font-bold text-sm transition-colors flex items-center gap-2 ml-2">
              Search
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-secondary-500">
            <span className="font-medium text-secondary-900">Popular:</span>
            <span className="hover:text-primary-500 cursor-pointer transition-colors">
              Pizza
            </span>
            ,
            <span className="hover:text-primary-500 cursor-pointer transition-colors">
              Sushi
            </span>
            ,
            <span className="hover:text-primary-500 cursor-pointer transition-colors">
              Burgers
            </span>
          </div>
        </motion.div>

        {/* Hero Image Composition */}
        <motion.div initial={{
        opacity: 0,
        x: 20
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="relative hidden lg:block">
          <div className="relative z-10">
            <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Delicious Burger" className="w-full h-auto rounded-3xl shadow-2xl shadow-primary-500/20 rotate-[-2deg] hover:rotate-0 transition-transform duration-500" />

            {/* Floating Card 1 */}
            <motion.div initial={{
            y: 20,
            opacity: 0
          }} animate={{
            y: 0,
            opacity: 1
          }} transition={{
            delay: 0.6
          }} className="absolute -bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-xs">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-secondary-900">Fast Delivery</p>
                <p className="text-xs text-secondary-500">
                  Average time 25 min
                </p>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div initial={{
            y: -20,
            opacity: 0
          }} animate={{
            y: 0,
            opacity: 1
          }} transition={{
            delay: 0.8
          }} className="absolute -top-10 -right-5 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-secondary-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>)}
              </div>
              <p className="text-xs font-bold text-secondary-900">
                5k+ orders today
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>;
}