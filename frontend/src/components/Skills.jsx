import React from 'react';
import { skills } from '../data/mockData';
import { motion } from 'framer-motion';

const Skills = () => {
  return (
    <section id="skills" className="py-32 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-32">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
          >
            Capabilities
          </motion.span>
          <h2 className="fluid-text-8xl font-black text-gray-900 leading-none">
            Technical <br /> <span className="text-gray-300 italic">Arsenal.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {skills.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="relative group p-12 rounded-[3.5rem] bg-white border border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 overflow-hidden"
            >
              {/* Glass Header */}
              <div className="flex items-center justify-between mb-10 relative z-10">
                <h3 className="text-2xl font-black text-gray-900 tracking-tighter uppercase leading-none">{category.category}</h3>
                <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-red-500 transition-all duration-500 shadow-inner">
                  <div className="w-2 h-2 rounded-full bg-red-500 group-hover:bg-white animate-pulse" />
                </div>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-6 py-3 bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-gray-100 hover:border-red-500/30 hover:text-gray-900 hover:bg-white transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Decorative Elements */}
              <div className="absolute -right-10 -bottom-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none">
                <span className="text-9xl font-black uppercase italic leading-none">{category.category.charAt(0)}</span>
              </div>

              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          ))}
        </div>

        {/* Decorative Background Text */}
        <div className="absolute -bottom-20 -right-20 text-[20vw] font-black text-gray-900 opacity-[0.01] pointer-events-none select-none uppercase leading-none">
          CAPABLE
        </div>
      </div>
    </section>
  );
};

export default Skills;
