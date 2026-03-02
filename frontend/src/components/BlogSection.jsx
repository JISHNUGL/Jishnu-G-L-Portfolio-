import React from 'react';
import { motion } from 'framer-motion';
import { blogPosts } from '../data/mockData';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';

const BlogSection = () => {
    // Show only the 2 most recent posts
    const featuredPosts = blogPosts.slice(0, 2);

    return (
        <section id="insights" className="py-40 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-32">
                    <div className="max-w-2xl text-center lg:text-left">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
                        >
                            Intellectual Capital
                        </motion.span>
                        <h2 className="fluid-text-9xl font-black text-gray-900 leading-[0.9] tracking-tighter uppercase mb-8">
                            Knowledge <span className="text-gray-300 italic">Exchange.</span>
                        </h2>
                        <p className="text-xl text-gray-400 font-light leading-relaxed italic opacity-80 max-w-xl">
                            "Innovation stays stagnant without sharing. Here's my latest analysis on industry trends and automation strategies."
                        </p>
                    </div>

                    <Link
                        to="/blog"
                        className="group flex items-center gap-6 px-10 py-6 bg-gray-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.4em] hover:bg-red-500 hover:scale-[1.02] transition-all shadow-2xl shadow-black/10 self-center lg:self-end"
                    >
                        Access Archives
                        <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
                    {featuredPosts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.8 }}
                            className="group flex flex-col md:flex-row gap-8 lg:gap-12 items-center"
                        >
                            <div className="w-full md:w-3/5 lg:w-4/5 aspect-[4/5] rounded-[3.5rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-sm group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                />
                            </div>

                            <div className="flex-1 space-y-6 text-center md:text-left">
                                <div className="flex items-center justify-center md:justify-start gap-4">
                                    <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">{post.category}</span>
                                    <div className="h-px w-12 bg-gray-100 group-hover:bg-red-500/20 transition-colors" />
                                </div>

                                <h3 className="text-4xl lg:text-5xl font-black text-gray-900 leading-[0.95] tracking-tighter uppercase group-hover:text-red-500 transition-colors duration-500">
                                    {post.title}
                                </h3>

                                <div className="flex items-center justify-center md:justify-start gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <Calendar size={14} className="text-gray-300" />
                                    <span>{post.date}</span>
                                </div>

                                <p className="text-gray-400 font-light text-lg italic leading-relaxed line-clamp-3">
                                    "{post.excerpt}"
                                </p>

                                <div className="pt-6">
                                    <Link
                                        to={`/blog/${post.id}`}
                                        className="inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-gray-900 group/btn"
                                    >
                                        Inspect Article
                                        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover/btn:bg-red-500 transition-colors">
                                            <ArrowRight size={16} className="group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all" />
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>

            {/* Background Branding */}
            <div className="absolute -bottom-20 -right-20 text-[20vw] font-black text-gray-900 opacity-[0.01] pointer-events-none select-none uppercase -z-10">
                LATEST
            </div>
        </section>
    );
};

export default BlogSection;
