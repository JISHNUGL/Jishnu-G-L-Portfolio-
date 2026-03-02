import React, { useState, useEffect } from 'react';
import { Award, CheckCircle, X, Search, Award as AwardIcon, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import config from '../config';
import { certifications as mockCerts } from '../data/mockData';

const Certifications = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [certs, setCerts] = useState(mockCerts);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const response = await fetch(`${config.API_BASE_URL}/certifications`);
        if (response.ok) {
          const data = await response.json();
          if (data.length > 0) setCerts(data);
        }
      } catch (error) {
        console.error("Failed to fetch certifications:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCerts();
  }, []);

  // Split certs back into their dedicated sections (ensure no overlap or loss)
  const skillBadges = certs.filter(c =>
    c.category === 'Badge' ||
    c.name.toLowerCase().includes('badge')
  );
  const professionalCerts = certs.filter(c => !skillBadges.some(b => b.name === c.name));

  if (isLoading && certs.length === 0) {
    return (
      <div className="py-48 flex flex-col items-center justify-center gap-6 bg-white">
        <div className="w-12 h-12 border-4 border-gray-100 border-t-red-500 rounded-full animate-spin" />
        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Syncing Credentials...</div>
      </div>
    );
  }

  return (
    <section id="certifications" className="py-32 md:py-48 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50/50 -skew-x-12 translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20 lg:mb-32">
            <div className="max-w-3xl text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
                <div className="w-12 h-px bg-red-500" />
                <span className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em]">Professional Mastery</span>
              </div>
              <h2 className="fluid-text-8xl font-black text-gray-900 mb-12">
                Official <br /> <span className="text-gray-300 italic">Certifications.</span>
              </h2>
              <p className="text-lg md:text-2xl font-light text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Internationally recognized credentials validating enterprise-level expertise in CRM architecture, ITSM operations, and business strategy.
              </p>
            </div>
            <div className="flex flex-col items-center lg:items-end gap-6 text-center lg:text-right">
              <div>
                <div className="text-4xl font-black text-gray-900 leading-none">{professionalCerts.length}</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Executive Credentials</div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Professional Certs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {professionalCerts.map((cert, index) => (
            <motion.div
              key={cert.id || index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col min-h-[500px] rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-sm transition-all duration-700 hover:shadow-2xl hover:bg-white"
            >
              <div
                className="flex-[3] relative overflow-hidden bg-gray-100 cursor-pointer min-h-[300px]"
                onClick={() => setSelectedImage(cert.image)}
              >
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-gray-900/10 to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center p-12 transition-all duration-700 group-hover:scale-105">
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="w-full h-full object-contain drop-shadow-2xl"
                    onError={(e) => { e.target.src = 'https://placehold.co/400x400/ffffff/ef4444?text=Credential'; }}
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm z-20">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                    <Search size={24} className="text-gray-900" />
                  </div>
                </div>
              </div>

              <div className="flex-[2] p-8 md:p-10 flex flex-col justify-between relative bg-white border-t border-gray-50">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-red-50 text-[10px] font-black uppercase tracking-widest text-red-500 rounded-full border border-red-100">
                      {cert.issuer}
                    </span>
                    <div className="w-1 h-1 rounded-full bg-gray-200" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{cert.status}</span>
                  </div>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight leading-none group-hover:text-red-500 transition-colors uppercase">
                    {cert.name}
                  </h3>
                </div>
                <div className="flex items-center justify-between pt-6">
                  <span className="text-[10px] font-black italic text-gray-300">{cert.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Badges Section */}
        {skillBadges.length > 0 && (
          <div className="mt-24 lg:mt-40 pt-24 border-t border-gray-100">
            <div className="text-center lg:text-left mb-16 lg:mb-20">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase mb-6">Technical <span className="text-gray-300 italic">Endorsements.</span></h3>
              <p className="max-w-2xl text-lg text-gray-500 font-light">
                Verified skill badges and platform-specific endorsements covering specialized tools and technical implementations.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skillBadges.map((badge, index) => (
                <motion.div
                  key={badge.id || `badge-${index}`}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onClick={() => setSelectedImage(badge.image)}
                  className="group flex flex-col items-center text-center p-10 bg-gray-50 rounded-[3rem] border border-gray-100/50 hover:bg-white hover:shadow-xl hover:border-white transition-all duration-500 cursor-pointer"
                >
                  <div className="w-24 h-24 bg-white rounded-3xl p-5 shadow-sm transition-shadow flex items-center justify-center mb-6">
                    <img
                      src={badge.image}
                      alt={badge.name}
                      className="w-full h-full object-contain"
                      onError={(e) => { e.target.src = 'https://placehold.co/100x100/ffffff/ef4444?text=Badge'; }}
                    />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="px-2 py-0.5 bg-red-100 text-[8px] font-black uppercase tracking-widest text-red-500 rounded-md mb-3">{badge.issuer}</span>
                    <h4 className="text-sm font-black text-gray-900 leading-[1.3] uppercase tracking-tight min-h-[40px] px-2">{badge.name}</h4>
                    <p className="text-[10px] font-black italic text-gray-300 mt-4">{badge.year}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-12 bg-gray-900/98 backdrop-blur-2xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative max-w-5xl w-full aspect-video bg-white rounded-[4rem] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-10 right-10 z-[210] w-16 h-16 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-900 hover:bg-black hover:text-white transition-all shadow-xl"
              >
                <X size={24} />
              </button>
              <div className="w-full h-full flex items-center justify-center p-12 md:p-24 bg-gray-50/50">
                <img
                  src={selectedImage}
                  alt="Official Certification"
                  className="max-w-full max-h-full object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.15)] rounded-lg"
                />
              </div>
              <div className="absolute bottom-10 left-10 md:left-24">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-white">
                    <AwardIcon size={20} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Credential Status</div>
                    <div className="text-xs font-bold text-gray-900 uppercase tracking-widest flex items-center gap-2">
                      <CheckCircle size={14} className="text-green-500" />
                      Verified & Active
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
