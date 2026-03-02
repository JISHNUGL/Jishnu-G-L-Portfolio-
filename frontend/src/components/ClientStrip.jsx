import React from 'react';
import { clients } from '../data/mockData';
import { motion } from 'framer-motion';

const ClientStrip = () => {
  return (
    <section id="clients" className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header - Subtle but premium */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-4">
          <div>
            <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Collaboration</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-none">
              Trusted by <br /> <span className="text-gray-300">Market Leaders.</span>
            </h2>
          </div>
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest md:max-w-xs">
            Proven track record across manufacturing, technology, and logistics sectors.
          </p>
        </div>

        {/* Minimalist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-t border-l border-gray-100">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group p-12 lg:p-16 border-r border-b border-gray-100 flex flex-col items-center justify-center relative overflow-hidden bg-white/30 hover:bg-white transition-colors duration-500"
            >
              <div className="relative z-10 text-center">
                <h3 className="text-2xl font-black text-gray-400 group-hover:text-red-500 transition-all duration-500 tracking-tighter uppercase">
                  {client.name}
                </h3>
                <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-2">{client.industry}</p>
              </div>

              {/* Visual Accent */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-red-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientStrip;
