import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { projects } from '../data/mockData';
import {
    X,
    ArrowLeft,
    ExternalLink,
    Code,
    ArrowRight,
    ShieldCheck,
    Target,
    Zap,
    ChevronRight,
    Layout,
    Cpu,
    Globe
} from 'lucide-react';
import { motion } from 'framer-motion';
import useSEO from '../hooks/useSEO';
import Navbar from '../components/Navbar';
import NotFound from './NotFound';
import Footer from '../components/Footer';

const ProjectDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projects.find(p => p.id === parseInt(id));

    useSEO(project ? project.title : "Project Details", project ? project.tagline : "Detailed case study of my professional projects and operational impact.");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!project) {
        return <NotFound />;
    }

    return (
        <div className="relative bg-white min-h-screen bg-grid">
            <Navbar />

            {/* Hero Section - Cinematic Detail */}
            <section className="relative pt-40 pb-20 md:pt-60 md:pb-40 overflow-hidden bg-gray-50/50">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none overflow-hidden">
                    <div className="absolute -bottom-20 -left-20 text-[25vw] font-black text-gray-900 leading-none uppercase select-none">
                        {project.category.split(' ')[0]}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <Link
                                to="/#work"
                                className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-red-500 transition-colors"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate('/#work');
                                    setTimeout(() => {
                                        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                                    }, 100);
                                }}
                            >
                                <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
                                Back to Projects
                            </Link>
                            <div className="h-px w-8 bg-gray-200" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500">
                                Case Study . 0{project.id}
                            </span>
                        </div>

                        <h1 className="fluid-text-9xl font-black text-gray-900 mb-12">
                            {project.title}
                        </h1>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-gray-200">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Category</span>
                                <span className="text-sm font-bold text-gray-900 uppercase tracking-widest">{project.category}</span>
                            </div>
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Industry</span>
                                <span className="text-sm font-bold text-gray-900 uppercase tracking-widest">{project.industry}</span>
                            </div>
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Type</span>
                                <span className="text-sm font-bold text-gray-900 uppercase tracking-widest">{project.client}</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative aspect-[21/9] rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] bg-gray-100 group mt-24"
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                            onError={(e) => { e.target.src = 'https://placehold.co/1200x600/eeeeee/999999?text=' + project.title; }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-24 md:py-40">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

                        {/* Project Synopsis */}
                        <div className="lg:col-span-8 space-y-32">

                            {/* The Challenge */}
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <h4 className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-red-500 mb-8">
                                    <div className="w-10 h-px bg-red-500" />
                                    The Critical Problem
                                </h4>
                                <p className="text-2xl sm:text-3xl md:text-5xl font-light text-gray-900 leading-[1.2] tracking-tight">
                                    {project.problem}
                                </p>
                            </motion.div>

                            {/* The Solution */}
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <h4 className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-red-500 mb-8">
                                    <div className="w-10 h-px bg-red-500" />
                                    The Implemented Solution
                                </h4>
                                <p className="text-xl md:text-3xl font-light text-gray-600 leading-relaxed max-w-4xl">
                                    {project.solution}
                                </p>
                            </motion.div>

                            {/* Visual Divider / Large Metric Mockup */}
                            <div className="relative aspect-[21/9] bg-gray-900 rounded-[3rem] overflow-hidden group shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-transparent mix-blend-overlay" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-[15vw] font-black text-white/5 uppercase select-none tracking-tighter">IMPACT</span>
                                </div>
                                <div className="absolute bottom-12 left-12">
                                    <div className="flex items-center gap-4 text-white">
                                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                                            <Zap size={20} className="text-red-500" />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-[0.3em]">Scalable Performance</span>
                                    </div>
                                </div>
                            </div>

                            {/* Key Deliverables / Impact List */}
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <h4 className="flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-red-500 mb-12">
                                    <div className="w-10 h-px bg-red-500" />
                                    Business Results & Impact
                                </h4>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {project.impact.map((point, i) => (
                                        <li key={i} className="group p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-full">
                                            <div className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center mb-8 shadow-sm group-hover:bg-red-500 group-hover:text-white transition-colors duration-500">
                                                <ChevronRight size={20} />
                                            </div>
                                            <p className="text-xl md:text-2xl font-light text-gray-900 leading-tight">
                                                {point}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>

                        {/* Sidebar Details */}
                        <div className="lg:col-span-4 lg:sticky lg:top-40 self-start">
                            <div className="space-y-16">

                                {/* Tech Stack */}
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-3">
                                        <Cpu size={14} className="text-red-500" />
                                        Technology Stack
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className="px-5 py-2.5 bg-gray-900 text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* External Links */}
                                {(project.liveUrl || project.codeUrl) && (
                                    <div className="pt-12 border-t border-gray-100">
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-3">
                                            <Globe size={14} className="text-red-500" />
                                            Project Assets
                                        </h4>
                                        <div className="space-y-4">
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center justify-between p-6 rounded-3xl bg-gray-900 text-white hover:bg-red-500 transition-all group"
                                                >
                                                    <span className="text-xs font-black uppercase tracking-widest">Live Prototype</span>
                                                    <ExternalLink size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                                </a>
                                            )}
                                            {project.codeUrl && (
                                                <a
                                                    href={project.codeUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center justify-between p-6 rounded-3xl border border-gray-200 text-gray-900 hover:border-black transition-all group"
                                                >
                                                    <span className="text-xs font-black uppercase tracking-widest">Source Repository</span>
                                                    <Code size={20} className="transition-transform group-hover:scale-110" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Tagline / Final Word */}
                                <div className="p-10 rounded-[3rem] bg-gray-900 text-white relative overflow-hidden group">
                                    <div className="relative z-10">
                                        <Target className="text-red-500 mb-6" size={32} />
                                        <p className="text-lg font-light leading-relaxed mb-6 opacity-80 italic">
                                            "Each deliverable is a commitment to performance and operational excellence."
                                        </p>
                                        <div className="h-px w-12 bg-red-500" />
                                    </div>
                                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                                        <Layout size={120} />
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Next Project Redirect */}
            <section className="py-40 bg-gray-50 border-t border-gray-200 lg:border-none">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 mb-12 block">Next Up</span>
                    <Link
                        to={`/project/${projects[(projects.findIndex(p => p.id === project.id) + 1) % projects.length].id}`}
                        className="group inline-block"
                    >
                        <h2 className="fluid-text-8xl font-black text-gray-900 transition-transform group-hover:scale-95 duration-700">
                            {projects[(projects.findIndex(p => p.id === project.id) + 1) % projects.length].title}
                        </h2>
                        <div className="mt-12 flex items-center justify-center gap-6">
                            <div className="w-20 h-20 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white transition-all duration-500">
                                <ArrowRight size={32} className="transition-transform group-hover:translate-x-2" />
                            </div>
                        </div>
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default ProjectDetails;
