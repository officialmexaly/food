import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, CheckCircle } from 'lucide-react';
export function DownloadApp() {
  return <section className="max-w-7xl mx-auto px-4 md:px-6 mb-20">
      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl overflow-hidden shadow-2xl relative">
        <div className="grid md:grid-cols-2 items-center gap-12 p-8 md:p-16">
          <div className="text-white z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              Get the full experience on the app
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-md">
              Download the CraveFeed app for exclusive deals, better tracking,
              and faster checkout.
            </p>

            <ul className="space-y-4 mb-10">
              {['Real-time order tracking', 'Exclusive mobile-only deals', 'Faster checkout with saved info'].map(item => <li key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium">{item}</span>
                </li>)}
            </ul>

            <div className="flex flex-wrap gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-gray-900 transition-colors shadow-lg">
                <Smartphone className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider">
                    Download on the
                  </div>
                  <div className="text-sm leading-none">App Store</div>
                </div>
              </button>
              <button className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-3 hover:bg-gray-900 transition-colors shadow-lg">
                <Smartphone className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider">
                    Get it on
                  </div>
                  <div className="text-sm leading-none">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          <motion.div initial={{
          y: 100,
          opacity: 0
        }} whileInView={{
          y: 0,
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8
        }} className="relative hidden md:block">
            <img src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="App Preview" className="w-64 mx-auto rounded-[3rem] border-8 border-black shadow-2xl rotate-[-5deg] hover:rotate-0 transition-transform duration-500" />
            {/* Floating Elements */}
            <div className="absolute top-20 right-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce">
              <span className="text-2xl">🍔</span>
            </div>
            <div className="absolute bottom-20 left-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce delay-700">
              <span className="text-2xl">🍕</span>
            </div>
          </motion.div>
        </div>

        {/* Background Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>
    </section>;
}