import React from 'react';
import { personalInfo } from '../data/mockData';
import { Linkedin, Mail, ArrowUpCircle } from 'lucide-react';
import { motion } from 'framer-motion';


const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white pt-40 pb-12 relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-0 left-0 w-full text-center pointer-events-none select-none">
        <span className="text-[25vw] font-black text-white/[0.02] uppercase leading-none block">STRATEGY</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">

          {/* Brand & Mission */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-10">
              <span className="text-4xl font-black uppercase tracking-tighter">{personalInfo.name}</span>
              <div className="w-2 h-2 rounded-full bg-red-500" />
            </div>
            <p className="text-3xl md:text-4xl font-light text-gray-500 leading-tight max-w-xl">
              Dismantling complexity. <br />
              <span className="text-white font-black italic">Building Efficiency.</span>
            </p>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-8">Navigation</h4>
              <nav className="flex flex-col gap-4">
                {['about', 'work', 'skills', 'certifications'].map(id => (
                  <button key={id} onClick={() => scrollToSection(id)} className="text-gray-400 hover:text-white transition-colors text-left uppercase text-[10px] font-black tracking-widest">{id}</button>
                ))}
              </nav>
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 mb-8">Contact</h4>
              <div className="flex flex-col gap-4">
                <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest">Email</a>
                <a href={personalInfo.linkedin} target="_blank" className="text-gray-400 hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest">LinkedIn</a>
              </div>
            </div>
            <div className="hidden md:block">
              <button
                onClick={scrollToTop}
                className="w-20 h-20 rounded-full border border-gray-800 flex items-center justify-center hover:bg-white hover:border-white group transition-all"
              >
                <ArrowUpCircle className="text-gray-600 group-hover:text-black transition-colors" size={32} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">
            © {new Date().getFullYear()} {personalInfo.name} • Private Digital Presence
          </p>
          <div className="flex items-center gap-6">
            <div className="w-1 h-1 rounded-full bg-red-500" />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Coimbatore, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
