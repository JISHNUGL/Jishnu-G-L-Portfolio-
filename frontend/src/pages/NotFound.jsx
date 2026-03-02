import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-white min-h-screen relative overflow-hidden flex flex-col pt-32">
            <Navbar />

            <div className="flex-1 flex flex-col items-center justify-center text-center px-10 relative z-10">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-[12px] font-black uppercase tracking-[0.5em] mb-8 block"
                >
                    Error 404
                </motion.span>

                <h1 className="fluid-text-9xl font-black text-gray-900 uppercase tracking-tighter mb-10 leading-[0.8]">
                    Route <span className="text-gray-200 block italic">Derailed.</span>
                </h1>

                <p className="text-2xl font-light text-gray-400 max-w-xl leading-relaxed mb-16 italic opacity-80">
                    &ldquo;The path you are looking for has been dismantled or moved. Let's return to the source.&rdquo;
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                    <button
                        onClick={() => navigate('/')}
                        className="group relative px-10 py-5 bg-gray-900 text-white font-bold text-[11px] uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/20 active:scale-95 rounded-full flex items-center gap-3"
                    >
                        <Home size={16} className="relative z-10" />
                        <span className="relative z-10">Back to Base</span>
                        <div className="absolute inset-0 bg-red-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                    </button>

                    <button
                        onClick={() => navigate(-1)}
                        className="px-10 py-5 bg-white text-gray-900 font-bold text-[11px] uppercase tracking-widest border border-gray-200 hover:border-red-500 transition-all active:scale-95 rounded-full flex items-center gap-3"
                    >
                        <ArrowLeft size={16} />
                        Go Back
                    </button>
                </div>
            </div>

            {/* Background Texture */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-black text-gray-900/[0.01] pointer-events-none select-none uppercase">
                EMPTY
            </div>

            <Footer />
        </div>
    );
};

export default NotFound;
