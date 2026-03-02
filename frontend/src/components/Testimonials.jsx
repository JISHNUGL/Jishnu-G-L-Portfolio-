import React, { useState, useEffect } from 'react';
import { testimonials } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-32 bg-gray-900 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none select-none">
        <span className="text-[30vw] font-black text-white uppercase leading-none block text-center">TRUST</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            Social Proof
          </motion.span>
          <h2 className="fluid-text-7xl font-black text-white uppercase tracking-tighter">
            What <span className="text-gray-500 italic">Partners</span> Say.
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/5 backdrop-blur-3xl p-12 md:p-20 rounded-[4rem] border border-white/10 shadow-2xl relative"
            >
              <Quote className="text-red-500/20 absolute top-12 left-12" size={80} />

              <p className="text-2xl md:text-4xl font-light text-gray-300 leading-tight mb-12 italic relative z-10">
                &ldquo;{testimonials[currentIndex].quote}&rdquo;
              </p>

              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-red-800 flex items-center justify-center text-white font-black text-2xl shadow-xl">
                  {testimonials[currentIndex].author.charAt(0)}
                </div>
                <div className="text-left">
                  <h4 className="text-xl font-black text-white uppercase tracking-tighter">{testimonials[currentIndex].author}</h4>
                  <p className="text-[10px] font-black uppercase tracking-widest text-red-500 mt-1">
                    {testimonials[currentIndex].role} &bull; {testimonials[currentIndex].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-8 mt-12">
            <button
              onClick={prev}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all group scale-90 hover:scale-100"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1.5 transition-all duration-500 rounded-full ${currentIndex === i ? 'w-12 bg-red-500' : 'w-3 bg-white/20'}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all group scale-90 hover:scale-100"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
