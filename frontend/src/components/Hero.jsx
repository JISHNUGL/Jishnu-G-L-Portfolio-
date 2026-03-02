import React, { useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/mockData';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, -150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.9]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center bg-transparent pt-32 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-20 relative z-10 flex flex-col items-center">

        {/* Dynamic Social Floating Links */}
        <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-8 z-30">
          {[
            { icon: Mail, url: `mailto:${personalInfo.email}` },
            { icon: Linkedin, url: personalInfo.linkedin },
            { icon: Github, url: personalInfo.github }
          ].map((social, i) => (
            <motion.a
              key={i}
              href={social.url}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + (i * 0.1) }}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <social.icon size={20} />
            </motion.a>
          ))}
          <div className="w-px h-24 bg-gray-200 mx-auto mt-4" />
        </div>

        {/* Main Content Grid */}
        <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Text Column */}
          <div className="lg:col-span-7 z-20 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mt-12 lg:mt-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-[0.3em] mb-12 border border-red-100 shadow-sm mx-auto lg:mx-0">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                Available for Projects
              </span>
            </motion.div>

            <h1 className="fluid-text-9xl font-black text-gray-900 uppercase">
              <span className="block overflow-hidden py-2 -my-2">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  Jishnu
                </motion.span>
              </span>
              <span className="block overflow-hidden text-red-500 py-2 -my-2">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  G L.
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-8 flex flex-col md:flex-row items-center lg:items-center gap-6"
            >
              <p className="text-lg md:text-xl text-gray-500 font-light max-w-md leading-relaxed mx-auto lg:mx-0">
                Streamlining operations and driving revenue through <strong className="text-gray-900 font-semibold italic">expert ITSM automation.</strong>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-4 px-1"
            >
              <button
                onClick={() => scrollToSection('work')}
                className="group relative px-8 py-4 bg-gray-900 text-white font-bold text-[10px] uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/20 active:scale-95 w-full sm:w-auto rounded-full"
              >
                <span className="relative z-10">Explore My Work</span>
                <div className="absolute inset-0 bg-red-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-white text-gray-900 font-bold text-[10px] uppercase tracking-widest border border-gray-200 hover:border-red-500 transition-all active:scale-95 w-full sm:w-auto rounded-full"
              >
                Get In Touch
              </button>

              <button
                onClick={() => window.open('/resume.pdf', '_blank')}
                className="px-8 py-4 bg-gray-50 text-gray-500 font-bold text-[10px] uppercase tracking-widest border border-transparent hover:border-gray-200 hover:bg-white hover:text-gray-900 transition-all active:scale-95 w-full sm:w-auto rounded-full flex items-center justify-center gap-3 group"
              >
                <span>Download Dossier</span>
                <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Right Image Column - Parallax */}
          <div className="lg:col-span-5 relative">
            <motion.div
              style={{ y: y2, scale }}
              className="relative aspect-[4/5] w-full max-w-[400px] mx-auto overflow-hidden rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] group"
            >
              <div className="absolute inset-0 bg-gray-50 z-0" />
              <img
                src="/images/hero-portrait.png"
                alt={personalInfo.name}
                className="w-full h-full object-cover object-center relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-gray-900/90 to-transparent z-20">
                <p className="text-white font-black text-lg tracking-tight uppercase leading-tight">{personalInfo.name}</p>
                <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">ITSM & Automation Specialist</p>
              </div>
            </motion.div>

          </div>
        </div>

      </div>

      {/* Scroll Indicator - Minimalist */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer"
        onClick={() => scrollToSection('metrics')}
      >
        <div className="w-px h-16 bg-gradient-to-b from-red-500 to-transparent" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 vertical-text py-2">Scroll</p>
      </motion.div>

    </section>
  );
};

export default Hero;

