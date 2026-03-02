import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MetricsStrip from "../components/MetricsStrip";
import ClientStrip from "../components/ClientStrip";
import ProjectGrid from "../components/ProjectGrid";
import About from "../components/About";
import Skills from "../components/Skills";
import Certifications from "../components/Certifications";
import BlogSection from "../components/BlogSection";
import Contact from "../components/Contact";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Toaster } from "../components/ui/toaster";
import { useLocation } from "react-router-dom";
import useSEO from "../hooks/useSEO";

const Home = () => {
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const { hash } = useLocation();

    useSEO("Home", "Jishnu G L - Business Analyst & ITSM Automation Specialist. Streamlining operations and implementing high-efficiency CRM & ITSM systems.");

    // Force scroll to top on refresh/initial mount and clear hash
    useEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }

        // Use a slightly longer timeout to ensure we override browser's native restoration
        setTimeout(() => {
            window.scrollTo(0, 0);

            // If the user refreshed with a hash, clear it so they stay at home
            if (window.location.hash) {
                window.history.replaceState(null, null, window.location.pathname);
            }

            // Allow hash-based scrolling only after this initial reset is done
            setIsInitialLoad(false);
        }, 10);
    }, []);

    useEffect(() => {
        // This only handles intentional navigation via hash changes (e.g. clicking Nav links)
        // after the initial mount has already settled at the top.
        if (hash && !isInitialLoad) {
            const id = hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [hash, isInitialLoad]);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 1000);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="relative overflow-hidden bg-white bg-grid">
            <Navbar />
            <Hero />
            <MetricsStrip />
            <About />
            <ClientStrip />
            <ProjectGrid />
            <Skills />
            <Certifications />
            <BlogSection />
            <Testimonials />
            <Contact />
            <Footer />
            <Toaster />

            {/* Luxury Back to Top */}
            <AnimatePresence>
                {showBackToTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.5, y: 20 }}
                        onClick={scrollToTop}
                        className="fixed bottom-10 right-10 w-14 h-14 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-2xl z-50 hover:bg-black hover:scale-110 transition-all border border-gray-800"
                    >
                        <ArrowUp size={20} />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Home;
