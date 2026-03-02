import React, { useEffect, useRef, useState } from 'react';
import { metrics } from '../data/mockData';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

const AnimatedNumber = ({ value }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Clean the value of non-numeric chars for the spring
  const numericValue = parseInt(value) || 0;
  const suffix = value.toString().replace(/[0-9]/g, '');

  const spring = useSpring(0, { stiffness: 60, damping: 20 });
  const displayValue = useTransform(spring, (latest) => Math.floor(latest) + suffix);

  useEffect(() => {
    if (isInView) spring.set(numericValue);
  }, [isInView, numericValue, spring]);

  return (
    <motion.span ref={ref}>
      {displayValue}
    </motion.span>
  );
};

const MetricsStrip = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  return (
    <section id="metrics" ref={containerRef} className="py-24 md:py-40 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`relative group p-12 lg:p-16 rounded-[3rem] overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] hover:scale-[1.02] border ${index === 1
                ? 'bg-gray-900 border-gray-800'
                : 'bg-white/40 border-white/50 shadow-2xl shadow-gray-200/50'
                } backdrop-blur-2xl`}
            >
              <div className="relative z-10">
                <div className={`fluid-text-8xl font-black mb-6 tracking-tighter ${index === 1 ? 'text-red-500' : 'text-gray-900'
                  }`}>
                  <AnimatedNumber value={metric.value} />
                </div>

                <h3 className={`text-[10px] font-black uppercase tracking-[0.4em] mb-4 ${index === 1 ? 'text-gray-400' : 'text-red-500'
                  }`}>
                  {metric.label}
                </h3>

                <p className={`text-base leading-relaxed font-light ${index === 1 ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                  {metric.description}
                </p>
              </div>

              {/* Unique Visual Accents */}
              {index === 1 ? (
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-red-500/10 rounded-full blur-[100px] pointer-events-none" />
              ) : (
                <div className="absolute top-0 right-0 p-8">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-red-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decal */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[25vw] font-black text-gray-900/[0.01] pointer-events-none select-none uppercase">
        DATA
      </div>
    </section>
  );
};

export default MetricsStrip;
