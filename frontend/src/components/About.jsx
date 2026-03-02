import React, { useEffect, useState } from 'react';
import { timeline as mockTimeline } from '../data/mockData';
import { motion } from 'framer-motion';
import config from '../config';

const About = () => {
    const [timeline, setTimeline] = useState([]);

    useEffect(() => {
        const fetchCareerData = async () => {
            try {
                const [expRes, eduRes] = await Promise.all([
                    fetch(`${config.API_BASE_URL}/experience`),
                    fetch(`${config.API_BASE_URL}/education`)
                ]);

                let combined = [];
                if (expRes.ok) {
                    const exps = await expRes.json();
                    combined = [...combined, ...exps.map(e => ({ ...e, type: 'Experience' }))];
                }
                if (eduRes.ok) {
                    const edus = await eduRes.json();
                    combined = [...combined, ...edus.map(e => ({ ...e, type: 'Education' }))];
                }

                if (combined.length > 0) {
                    // Simple sort by year (assuming "2024 - Present" or "2024")
                    combined.sort((a, b) => {
                        const yearA = a.year.split(' ')[0];
                        const yearB = b.year.split(' ')[0];
                        return parseInt(yearB) - parseInt(yearA);
                    });
                    setTimeline(combined);
                } else {
                    setTimeline(mockTimeline);
                }
            } catch (error) {
                console.error("Failed to fetch career path:", error);
                setTimeline(mockTimeline);
            }
        };
        fetchCareerData();
    }, []);

    return (
        <section id="about" className="py-32 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Cinematic Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

                    {/* Left: Huge Typography & Identity */}
                    <div className="lg:col-span-5 lg:sticky lg:top-32 text-center lg:text-left pt-6">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-8 block"
                        >
                            Career Path
                        </motion.span>
                        <h2 className="fluid-text-7xl font-black text-gray-900 mb-10">
                            Evolving <br /> <span className="text-gray-300">Through</span> <br /> Logic.
                        </h2>
                        <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-sm mx-auto lg:mx-0">
                            From academic excellence in Computer Science to driving digital efficiency through advanced automation and data operations.
                        </p>
                    </div>

                    {/* Right: Modern Timeline */}
                    <div className="lg:col-span-7 space-y-24">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={item.id || index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                whileHover={{ x: 10 }}
                                className="relative pl-12 border-l-2 border-gray-100 group transition-colors hover:border-red-500/30"
                            >
                                {/* Indicator */}
                                <div className="absolute left-[-9px] top-0 w-[16px] h-[16px] rounded-full bg-white border-2 border-gray-200 group-hover:border-red-500 group-hover:bg-red-500 transition-all duration-500" />

                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-red-500 text-[10px] font-black uppercase tracking-widest">{item.year}</span>
                                        <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest px-2 py-0.5 bg-gray-50 rounded-md border border-gray-100">
                                            {item.type || 'Experience'}
                                        </span>
                                    </div>
                                    <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                                        <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter group-hover:text-red-500 transition-colors">
                                            {item.role || item.degree}
                                        </h3>
                                        <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                                            {item.company || item.institution}
                                        </span>
                                    </div>
                                    <p className="text-lg text-gray-500 font-light max-w-xl leading-relaxed">
                                        {item.achievement || item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>

                {/* Floating Decorative Text */}
                <div className="absolute top-1/2 -left-20 -translate-y-1/2 text-[15vw] font-black text-gray-900/5 rotate-90 pointer-events-none select-none uppercase">
                    STORY
                </div>
            </div>
        </section>
    );
};

export default About;
