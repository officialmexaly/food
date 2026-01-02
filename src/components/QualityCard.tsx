import React from 'react';
import { ArrowUpRight, ArrowDownRight, BoxIcon } from 'lucide-react';
import { motion } from 'framer-motion';
interface QualityCardProps {
  title: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  icon: BoxIcon;
  description: string;
  color?: 'green' | 'orange' | 'brown';
  delay?: number;
}
export function QualityCard({
  title,
  value,
  trend,
  trendUp,
  icon: Icon,
  description,
  color = 'green',
  delay = 0
}: QualityCardProps) {
  const colorStyles = {
    green: {
      bg: 'bg-fresh-100',
      text: 'text-fresh-600',
      border: 'border-fresh-100'
    },
    orange: {
      bg: 'bg-harvest-100',
      text: 'text-harvest-500',
      border: 'border-harvest-100'
    },
    brown: {
      bg: 'bg-earth-100',
      text: 'text-earth-900',
      border: 'border-earth-100'
    }
  };
  const currentStyle = colorStyles[color];
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.5,
    delay
  }} whileHover={{
    y: -4,
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)'
  }} className="bg-white rounded-xl p-6 shadow-lg shadow-earth-900/5 border border-stone-100 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${currentStyle.bg} ${currentStyle.text}`}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && <div className={`flex items-center gap-1 text-sm font-medium ${trendUp ? 'text-fresh-600' : 'text-harvest-500'}`}>
            {trendUp ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            {trend}
          </div>}
      </div>

      <h3 className="text-stone-500 text-sm font-medium uppercase tracking-wide mb-1">
        {title}
      </h3>
      <div className="text-3xl font-serif font-bold text-earth-900 mb-2">
        {value}
      </div>
      <p className="text-stone-500 text-sm leading-relaxed mt-auto">
        {description}
      </p>
    </motion.div>;
}