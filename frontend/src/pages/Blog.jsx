import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts } from '../data/mockData';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Calendar, Clock, ArrowRight, Search, Filter } from 'lucide-react';
import useSEO from '../hooks/useSEO';

const Blog = () => {
    useSEO("Insights", "Expert analysis on ITSM, CRM, and AI automation by Jishnu G L.");
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', ...new Set(blogPosts.map(post => post.category))];

    const filteredPosts = blogPosts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-white bg-grid relative overflow-hidden">
            <Navbar />

            <main className="pt-32 pb-20 px-6 lg:px-8 max-w-7xl mx-auto">
                {/* Header */}
                <header className="mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
                    >
                        Intellectual Property
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="fluid-text-9xl font-black text-gray-900 leading-[0.9] tracking-tighter uppercase"
                    >
                        Strategic <span className="text-gray-300 italic">Insights.</span>
                    </motion.h1>
                </header>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
                    <div className="flex flex-wrap gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat
                                        ? 'bg-gray-900 text-white shadow-xl'
                                        : 'bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-900'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input
                            type="text"
                            placeholder="SEARCH INSIGHTS..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-full text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-red-500/10 border border-gray-100 placeholder:text-gray-300"
                        />
                    </div>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <AnimatePresence mode="popLayout">
                        {filteredPosts.map((post, index) => (
                            <motion.article
                                layout
                                key={post.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8 bg-gray-50 border border-gray-100 shadow-sm group-hover:shadow-xl transition-all duration-700">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                    <div className="absolute top-6 left-6">
                                        <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-gray-900 border border-white/20">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                                        <span className="flex items-center gap-1.5"><Calendar size={12} className="text-red-500" /> {post.date}</span>
                                        <span className="w-1 h-1 bg-gray-200 rounded-full" />
                                        <span className="flex items-center gap-1.5"><Clock size={12} className="text-red-500" /> {post.readTime}</span>
                                    </div>
                                    <h2 className="text-3xl font-black text-gray-900 group-hover:text-red-500 transition-colors uppercase tracking-tight leading-tight">
                                        {post.title}
                                    </h2>
                                    <p className="text-gray-500 font-light leading-relaxed line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <div className="pt-4">
                                        <Link
                                            to={`/blog/${post.id}`}
                                            className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-gray-900 hover:text-red-500 transition-colors group/link"
                                        >
                                            Analysis Details
                                            <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredPosts.length === 0 && (
                    <div className="py-40 text-center">
                        <p className="text-gray-300 text-[10px] font-black uppercase tracking-[0.5em]">No matching insights found.</p>
                    </div>
                )}
            </main>

            <Footer />

            {/* Background Texture */}
            <div className="fixed -bottom-20 -left-20 text-[25vw] font-black text-gray-900 opacity-[0.01] pointer-events-none select-none uppercase -z-10">
                BLOG
            </div>
        </div>
    );
};

export default Blog;
