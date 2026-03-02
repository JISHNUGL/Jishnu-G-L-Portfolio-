import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, Menu, X } from 'lucide-react';
import { personalInfo } from '../data/mockData';
import { motion, AnimatePresence, useScroll } from 'framer-motion';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'clients', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'blog', label: 'Insights', isPage: true },
  { id: 'contact', label: 'Contact' }
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active tab based on scroll position
      const sections = navLinks.map(link => document.getElementById(link.id));
      const currentSection = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (currentSection) setActiveTab(currentSection.id);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId, isPage = false) => {
    if (isPage) {
      if (sectionId === 'home') navigate('/');
      else navigate('/' + sectionId);
      setIsMobileMenuOpen(false);
      return;
    }

    if (location.pathname !== '/') {
      navigate('/#' + sectionId);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  const { scrollYProgress } = useScroll();

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 pt-6 px-6 ${scrolled ? 'pt-4' : 'pt-8'}`}>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-red-500 origin-left z-[101]"
        style={{ scaleX: scrollYProgress }}
      />
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${scrolled
        ? 'bg-white/70 backdrop-blur-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] py-3 px-8 rounded-full border border-white/40'
        : 'bg-transparent py-4 px-4'
        }`}>
        {/* Desktop Navigation */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-full">
          {/* Brand Logo */}
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative">
              <span className="text-xl font-black uppercase tracking-tighter text-gray-900 leading-none block">
                {personalInfo.name}
              </span>
              <div className="absolute -right-2 -top-1 w-1.5 h-1.5 rounded-full bg-red-500 group-hover:scale-150 transition-transform duration-500" />
            </div>
          </div>

          {/* Desktop Menu - High-end Tab style */}
          <div className="hidden lg:flex items-center gap-1 bg-gray-50/50 p-1 rounded-full border border-gray-100">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id, link.isPage)}
                className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 relative ${activeTab === link.id ? 'text-white' : 'text-gray-400 hover:text-gray-900'
                  }`}
              >
                <span className="relative z-10">{link.label}</span>
                <AnimatePresence>
                  {activeTab === link.id && (
                    <motion.div
                      layoutId="activeTab"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gray-900 rounded-full z-0 shadow-lg"
                    />
                  )}
                </AnimatePresence>
              </button>
            ))}
          </div>

          {/* Action Button */}
          <button
            onClick={() => scrollToSection('contact')}
            className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-red-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-500/20"
          >
            Hire Me
          </button>

          {/* Mobile Overlay Toggle */}
          <button
            className="lg:hidden p-2 text-gray-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[200] bg-white flex flex-col p-12 lg:hidden"
          >
            <div className="flex justify-between items-center mb-24">
              <span className="text-2xl font-black uppercase tracking-tighter">Jishnu G L</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-900"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-10">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id, link.isPage)}
                  className={`text-4xl font-black uppercase tracking-tighter text-left transition-colors ${activeTab === link.id ? 'text-red-500' : 'text-gray-900'
                    }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="mt-auto space-y-10">
              <div className="h-px w-full bg-gray-100" />
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Direct Inquiries</span>
                <a href={`mailto:${personalInfo.email}`} className="text-xl font-black text-gray-900 uppercase underline decoration-red-500 decoration-4 underline-offset-8">
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
