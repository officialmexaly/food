import React from 'react';
import { motion } from 'framer-motion';
import { Navigation } from '../components/Navigation';
import { TraceabilityMap } from '../components/TraceabilityMap';
import { QualityCard } from '../components/QualityCard';
import { ProductionCalendar } from '../components/ProductionCalendar';
import { SupplierProfile } from '../components/SupplierProfile';
import { ShieldCheck, Thermometer, Leaf, AlertCircle, Search, Bell } from 'lucide-react';
export function Dashboard() {
  return <div className="min-h-screen bg-natural-50 flex font-sans text-natural-900">
      <Navigation />

      <main className="ml-64 flex-1 p-8 lg:p-12 max-w-[1600px] mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <motion.h1 initial={{
            opacity: 0,
            y: -10
          }} animate={{
            opacity: 1,
            y: 0
          }} className="text-4xl font-serif font-bold text-earth-900 mb-2">
              Operations Overview
            </motion.h1>
            <motion.p initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.1
          }} className="text-stone-500">
              Welcome back, Sarah. System integrity is at{' '}
              <span className="text-fresh-600 font-bold">98.4%</span>
            </motion.p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input type="text" placeholder="Search lots, suppliers..." className="pl-10 pr-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-earth-900/20 w-64 shadow-sm" />
            </div>
            <button className="relative p-2.5 bg-white border border-stone-200 rounded-xl hover:bg-natural-50 transition-colors shadow-sm">
              <Bell className="w-5 h-5 text-earth-900" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-harvest-500 rounded-full border border-white"></span>
            </button>
          </div>
        </header>

        {/* Hero Section - Traceability Map */}
        <motion.section initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.2
      }} className="mb-10">
          <TraceabilityMap />
        </motion.section>

        {/* Metrics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <QualityCard title="Organic Compliance" value="100%" trend="+2.4%" trendUp={true} icon={Leaf} description="All active batches meet USDA Organic standards." color="green" delay={0.3} />
          <QualityCard title="Cold Chain Integrity" value="99.8%" trend="-0.1%" trendUp={false} icon={Thermometer} description="Minor fluctuation in Zone B, resolved automatically." color="orange" delay={0.4} />
          <QualityCard title="Safety Score" value="A+" icon={ShieldCheck} description="98/100 audit score. Next audit in 14 days." color="green" delay={0.5} />
          <QualityCard title="Active Alerts" value="2" icon={AlertCircle} description="1 weather warning, 1 pending supplier review." color="brown" delay={0.6} />
        </section>

        {/* Bottom Section: Calendar & Suppliers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar - Takes up 1 column */}
          <motion.div initial={{
          opacity: 0,
          x: -20
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.7
        }} className="lg:col-span-1">
            <ProductionCalendar />
          </motion.div>

          {/* Suppliers - Takes up 2 columns */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-earth-900">
                Featured Suppliers
              </h2>
              <button className="text-earth-800 font-medium text-sm hover:underline">
                View All Partners
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SupplierProfile name="Green Valley Farms" location="Sonoma County, CA" image="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" rating={4.9} badges={['USDA Organic', 'Fair Trade']} type="Primary Grower" delay={0.8} />
              <SupplierProfile name="Heritage Mills" location="Portland, OR" image="https://images.unsplash.com/photo-1535048687251-29508768832f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" rating={4.8} badges={['Non-GMO', 'Carbon Neutral']} type="Processor" delay={0.9} />
            </div>

            {/* Additional Info Card */}
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 1.0
          }} className="mt-6 bg-earth-900 rounded-xl p-8 text-natural-50 relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-center">
                <div>
                  <h3 className="font-serif font-bold text-2xl mb-2">
                    Sustainability Report Ready
                  </h3>
                  <p className="text-earth-100/80 max-w-md">
                    The Q3 environmental impact assessment is now available for
                    review. Carbon footprint reduced by 12%.
                  </p>
                </div>
                <button className="px-6 py-3 bg-white text-earth-900 font-bold rounded-lg hover:bg-natural-100 transition-colors shadow-lg">
                  Download PDF
                </button>
              </div>
              <Leaf className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 rotate-12" />
            </motion.div>
          </div>
        </div>
      </main>
    </div>;
}