import React from 'react';
import { motion } from 'motion/react';
import { PortfolioData } from '../../types';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  data: PortfolioData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Image */}
      {data.heroImageUrl && (
        <div className="absolute inset-0 z-0">
          <img 
            src={data.heroImageUrl} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          {/* Adjusted gradient overlay for better readability on bottom text */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-transparent" />
        </div>
      )}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 mt-auto pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col md:flex-row justify-between items-end gap-8 md:gap-12"
        >
          <div className="max-w-xl">
            <p className="text-sm font-display font-medium tracking-tight mb-4 uppercase text-brand-ink">
              {data.name}
            </p>
            <h1 className="text-3xl md:text-5xl font-display font-medium tracking-tighter leading-[1.1] text-brand-ink uppercase">
              {data.jobTitle}
            </h1>
          </div>
          
          <div className="max-w-md text-left">
            <p className="text-xl md:text-2xl font-sans text-brand-ink whitespace-pre-line leading-[1.45]">
              {data.oneLiner}
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-ink"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
