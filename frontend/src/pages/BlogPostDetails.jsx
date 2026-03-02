import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogPosts, personalInfo } from '../data/mockData';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Calendar, Clock, ArrowLeft, Share2, Linkedin, Twitter } from 'lucide-react';
import useSEO from '../hooks/useSEO';

const BlogPostDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const post = blogPosts.find(p => p.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useSEO(post?.title || "Blog", post?.excerpt || "Read the latest insights from Jishnu G L.");

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="text-center">
                    <h1 className="text-9xl font-black text-gray-100 mb-8 uppercase tracking-tighter">404</h1>
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 mb-12">Insight Not Located</p>
                    <Link to="/blog" className="px-12 py-6 bg-black text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-500 transition-all">
                        Return to Archives
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white bg-grid relative overflow-hidden">
            <Navbar />

            <main className="pt-32 pb-20 px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Back Button */}
                    <Link to="/blog" className="inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 hover:text-red-500 transition-colors mb-16 group">
                        <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                        Archives
                    </Link>

                    {/* Post Header */}
                    <header className="mb-20">
                        <div className="flex items-center gap-6 mb-8 text-[10px] font-black uppercase tracking-[0.3em]">
                            <span className="text-red-500">{post.category}</span>
                            <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
                            <span className="text-gray-400 flex items-center gap-2"><Calendar size={14} /> {post.date}</span>
                            <span className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
                            <span className="text-gray-400 flex items-center gap-2"><Clock size={14} /> {post.readTime}</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[0.95] tracking-tighter uppercase mb-12">
                            {post.title}
                        </h1>
                        <p className="text-xl md:text-2xl font-light text-gray-500 leading-relaxed italic border-l-4 border-red-500 pl-8">
                            &ldquo;{post.excerpt}&rdquo;
                        </p>
                    </header>

                    {/* Featured Image */}
                    <div className="relative aspect-[16/8] rounded-[3.5rem] overflow-hidden mb-20 bg-gray-100 shadow-2xl">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
                    </div>

                    {/* Post Content */}
                    <article className="prose prose-xl prose-gray max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tighter prose-p:font-light prose-p:leading-relaxed prose-p:text-gray-600 mb-32">
                        {post.content.split('\n').map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}
                    </article>

                    {/* Author & Share */}
                    <footer className="pt-20 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-12">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-full bg-gray-900 flex items-center justify-center overflow-hidden">
                                <span className="text-white font-black text-2xl uppercase tracking-tighter">JGL</span>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Strategist</p>
                                <p className="text-2xl font-black text-gray-900 uppercase tracking-tight">{personalInfo.name}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mr-4">Share Intelligence</span>
                            <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all shadow-sm">
                                <Linkedin size={18} />
                            </button>
                            <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all shadow-sm">
                                <Twitter size={18} />
                            </button>
                            <button className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all shadow-sm">
                                <Share2 size={18} />
                            </button>
                        </div>
                    </footer>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default BlogPostDetails;
