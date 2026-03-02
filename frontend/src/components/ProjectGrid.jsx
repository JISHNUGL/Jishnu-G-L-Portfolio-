import { useNavigate } from 'react-router-dom';
import { projects as mockProjects, categories } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Filter } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import config from '../config';

const ProjectGrid = () => {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState('all');
    const [projects, setProjects] = useState(mockProjects);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch(`${config.API_BASE_URL}/projects`);
                if (response.ok) {
                    const data = await response.json();
                    if (data.length > 0) setProjects(data);
                }
            } catch (error) {
                console.error("Failed to fetch projects:", error);
            }
        };
        fetchProjects();
    }, []);

    const filteredProjects = activeCategory === 'all'
        ? projects
        : projects.filter(p => p.category === activeCategory || (activeCategory === 'Data & AI' && (p.category === 'Data & AI' || p.category === 'AI/ML')));

    return (
        <section id="work" className="py-32 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24 lg:mb-40">
                    <div className="text-center lg:text-left">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 block"
                        >
                            Selected Works
                        </motion.span>
                        <h2 className="fluid-text-9xl font-black text-gray-900 flex flex-col">
                            Tactical <span className="text-gray-300 italic">Deployments.</span>
                        </h2>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2 bg-gray-50/50 p-2 rounded-[2.5rem] border border-gray-100 backdrop-blur-sm self-center lg:self-end">
                        {categories.map((cat) => {
                            const count = cat.id === 'all'
                                ? projects.length
                                : projects.filter(p => p.category === cat.label || (cat.label === 'Data & AI' && (p.category === 'Data & AI' || p.category === 'AI/ML'))).length;

                            const isActive = (cat.id === 'all' && activeCategory === 'all') || (activeCategory === cat.label);

                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id === 'all' ? 'all' : cat.label)}
                                    className={`px-6 py-3 rounded-full text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${isActive
                                        ? 'bg-gray-900 text-white shadow-xl'
                                        : 'text-gray-400 hover:text-gray-900 hover:bg-white'
                                        }`}
                                >
                                    <span>{cat.label}</span>
                                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] ${isActive
                                        ? 'bg-red-500 text-white'
                                        : 'bg-gray-200 text-gray-400'
                                        }`}>{count}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Editorial Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-40"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                                className="group cursor-pointer"
                                onClick={() => navigate(`/project/${project.id}`)}
                            >
                                {/* Media Container */}
                                <div className="relative aspect-[4/5] rounded-[3.5rem] overflow-hidden mb-12 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700 bg-gray-50 border border-gray-100/50">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                        onError={(e) => { e.target.src = 'https://placehold.co/800x1000/f3f4f6/111827?text=' + project.title; }}
                                    />

                                    {/* Abstract Accent Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    {/* Editorial Badge */}
                                    <div className="absolute top-12 right-12 z-10">
                                        <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                                            <ArrowUpRight size={28} />
                                        </div>
                                    </div>

                                    {/* Category Floating Tag */}
                                    <div className="absolute bottom-12 left-12">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-red-500" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/70 group-hover:text-white transition-colors duration-500 border-l border-white/20 pl-3">
                                                {project.industry}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Typography */}
                                <div className="space-y-6">
                                    <div className="flex items-center gap-6">
                                        <span className="text-[11px] font-black uppercase tracking-[0.5em] text-red-500">
                                            {project.category}
                                        </span>
                                        <div className="h-px flex-1 bg-gray-100 group-hover:bg-red-500/20 transition-colors" />
                                    </div>
                                    <h3 className="text-4xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-[0.9] group-hover:text-red-500 transition-colors duration-500">
                                        {project.title}
                                    </h3>
                                    <p className="text-gray-400 font-light text-xl leading-relaxed line-clamp-2 max-w-lg italic opacity-80 group-hover:opacity-100 transition-opacity">
                                        &ldquo;{project.problem.length > 120 ? project.problem.substring(0, 120) + '...' : project.problem}&rdquo;
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Background Texture */}
            <div className="absolute -bottom-20 -left-20 text-[25vw] font-black text-gray-900 opacity-[0.01] pointer-events-none select-none uppercase">
                WORKS
            </div>
        </section>
    );
};

export default ProjectGrid;
