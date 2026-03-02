import React, { useRef, useState } from 'react';
import { Mail, Linkedin, Send, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/mockData';
import { motion } from 'framer-motion';
import config from '../config';

const Contact = () => {
    const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success, error
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        company: '',
        lookingFor: 'General Inquiry'
    });
    const formRef = useRef();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('sending');

        try {
            const response = await fetch(`${config.API_BASE_URL}/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setFormStatus('success');
                setFormData({ name: '', email: '', message: '', company: '', lookingFor: 'General Inquiry' });
                setTimeout(() => setFormStatus('idle'), 3000);
            } else {
                setFormStatus('error');
                setTimeout(() => setFormStatus('idle'), 3000);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setFormStatus('error');
            setTimeout(() => setFormStatus('idle'), 3000);
        }
    };

    return (
        <section id="contact" className="py-32 bg-transparent relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Cinematic Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

                    {/* Left: Huge CTA */}
                    <div className="lg:col-span-7 flex flex-col justify-center relative z-10">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em] mb-8 block"
                        >
                            Inquiry
                        </motion.span>
                        <h2 className="fluid-text-8xl font-black text-gray-900 leading-[0.95] tracking-tighter relative z-10">
                            Let's Build
                            <span className="text-gray-500 block py-1 uppercase">Something</span>
                            Useful.
                        </h2>

                        <div className="flex flex-col gap-8 mt-4">
                            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-6 group">
                                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-red-500 transition-all duration-500">
                                    <Mail className="text-gray-400 group-hover:text-white" size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Direct Email</p>
                                    <p className="text-xl font-black text-gray-900 uppercase tracking-tight">{personalInfo.email}</p>
                                </div>
                            </a>

                            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-6 group">
                                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-600 transition-all duration-500">
                                    <Linkedin className="text-gray-400 group-hover:text-white" size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Digital Presence</p>
                                    <p className="text-xl font-black text-gray-900 uppercase tracking-tight">Connect on LinkedIn</p>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Right: Premium Form Container */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-[3.5rem] p-12 md:p-20 border border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] relative overflow-hidden group">
                            <form ref={formRef} onSubmit={handleSubmit} className="relative z-10 grid grid-cols-1 gap-12">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="flex flex-col gap-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Jishnu G L"
                                            className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 transition-all text-xl font-bold text-gray-900 placeholder:text-gray-200"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-1">Work Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="hello@jishnu.tech"
                                            className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 transition-all text-xl font-bold text-gray-900 placeholder:text-gray-200"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-1">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        required
                                        placeholder="Describe the objective of your inquiry..."
                                        className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 transition-all text-xl font-light text-gray-900 placeholder:text-gray-200 resize-none leading-relaxed"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={formStatus !== 'idle'}
                                    className={`w-full py-8 rounded-[2rem] flex items-center justify-center gap-6 text-xs font-black uppercase tracking-[0.4em] transition-all duration-700 ${formStatus === 'success'
                                        ? 'bg-green-500 text-white'
                                        : formStatus === 'error'
                                            ? 'bg-red-700 text-white'
                                            : formStatus === 'sending'
                                                ? 'bg-gray-100 text-gray-400'
                                                : 'bg-black text-white hover:bg-red-500 hover:scale-[1.02] shadow-2xl shadow-black/20 hover:shadow-red-500/40'
                                        }`}
                                >
                                    {formStatus === 'success' ? 'Message Received' : formStatus === 'error' ? 'Transmission Failed' : formStatus === 'sending' ? 'Transmitting Data...' : (
                                        <>
                                            Execute Inquiry
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                                <Send size={14} className="text-white" />
                                            </div>
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* Abstract Background Decoration */}
                            <div className="absolute top-[-20%] right-[-20%] w-60 h-60 bg-red-500/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-red-500/20 transition-colors duration-1000" />
                            <div className="absolute bottom-[-10%] left-[-10%] w-40 h-40 bg-gray-900/5 rounded-full blur-[80px] pointer-events-none" />
                        </div>
                    </div>

                </div>

                {/* Global Floating Text */}
                <div className="absolute -bottom-20 -right-20 text-[20vw] font-black text-gray-900 opacity-[0.02] pointer-events-none select-none uppercase">
                    CONTACT
                </div>
            </div>
        </section>
    );
};

export default Contact;
