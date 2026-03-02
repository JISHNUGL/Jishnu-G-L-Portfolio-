import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import config from '../../config';
import {
    LayoutDashboard,
    MessageSquare,
    FileText,
    Settings,
    Plus,
    Trash2,
    Eye,
    Edit3,
    X,
    FolderGit2,
    Award,
    Save,
    Briefcase,
    GraduationCap,
    TrendingUp,
    ShieldAlert
} from 'lucide-react';

import {
    blogPosts as mockBlogs,
    projects as mockProjects,
    certifications as mockCerts,
    timeline as mockTimeline
} from '../../data/mockData';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');

    // Initializing with mock data so they are shown immediately
    const [contacts, setContacts] = useState([]);
    const [blogs, setBlogs] = useState(mockBlogs);
    const [projects, setProjects] = useState(mockProjects);
    const [certs, setCerts] = useState(mockCerts);

    // Career path split
    const initialExps = mockTimeline.filter(item => !item.company?.includes('University') && !item.role?.includes('M.Sc'));
    const initialEdus = mockTimeline.filter(item => item.company?.includes('University') || item.role?.includes('M.Sc'));

    const [exps, setExps] = useState(initialExps);
    const [edus, setEdus] = useState(initialEdus);
    const [isLoading, setIsLoading] = useState(true);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('blog'); // blog, project, cert, exp, edu
    const [editingItem, setEditingItem] = useState(null);

    // Form States
    const [blogForm, setBlogForm] = useState({ title: '', excerpt: '', category: 'ITSM', readTime: '5 min read', image: '', content: '' });
    const [projectForm, setProjectForm] = useState({ title: '', client: '', industry: '', category: '', tagline: '', tags: [], problem: '', solution: '', impact: [], image: '', liveUrl: '', codeUrl: '' });
    const [certForm, setCertForm] = useState({ name: '', issuer: '', year: '', image: '', status: 'Certified', category: 'Professional' });
    const [expForm, setExpForm] = useState({ role: '', company: '', year: '', achievement: '', type: 'Work' });
    const [eduForm, setEduForm] = useState({ degree: '', institution: '', year: '', description: '', grade: '' });

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [contactsRes, blogsRes, projectsRes, certsRes, expsRes, edusRes] = await Promise.all([
                fetch(`${config.API_BASE_URL}/contact`),
                fetch(`${config.API_BASE_URL}/blogs`),
                fetch(`${config.API_BASE_URL}/projects`),
                fetch(`${config.API_BASE_URL}/certifications`),
                fetch(`${config.API_BASE_URL}/experience`),
                fetch(`${config.API_BASE_URL}/education`)
            ]);

            if (contactsRes.ok) setContacts(await contactsRes.json());

            // For others, only update if the API has data (to avoid clearing mock data if API is fresh)
            if (blogsRes.ok) {
                const data = await blogsRes.json();
                if (data.length > 0) setBlogs(data);
            }
            if (projectsRes.ok) {
                const data = await projectsRes.json();
                if (data.length > 0) setProjects(data);
            }
            if (certsRes.ok) {
                const data = await certsRes.json();
                if (data.length > 0) setCerts(data);
            }
            if (expsRes.ok) {
                const data = await expsRes.json();
                if (data.length > 0) setExps(data);
            }
            if (edusRes.ok) {
                const data = await edusRes.json();
                if (data.length > 0) setEdus(data);
            }
        } catch (error) {
            console.error("Fetch failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleOpenModal = (type, item = null) => {
        setModalType(type);
        setEditingItem(item);
        if (item) {
            if (type === 'blog') setBlogForm(item);
            else if (type === 'project') setProjectForm(item);
            else if (type === 'cert') setCertForm(item);
            else if (type === 'exp') setExpForm(item);
            else if (type === 'edu') setEduForm(item);
        } else {
            setBlogForm({ title: '', excerpt: '', category: 'ITSM', readTime: '5 min read', image: '', content: '' });
            setProjectForm({ title: '', client: '', industry: '', category: 'ITSM', tagline: '', tags: '', problem: '', solution: '', impact: '', image: '', liveUrl: '', codeUrl: '' });
            setCertForm({ name: '', issuer: '', year: '', image: '', status: 'Certified', category: 'Support' });
            setExpForm({ role: '', company: '', year: '', achievement: '', type: 'Work' });
            setEduForm({ degree: '', institution: '', year: '', description: '', grade: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let path = '';
        let body = {};

        if (modalType === 'blog') { path = 'blogs'; body = blogForm; }
        else if (modalType === 'project') {
            path = 'projects';
            body = {
                ...projectForm,
                tags: typeof projectForm.tags === 'string' ? projectForm.tags.split(',').map(t => t.trim()) : projectForm.tags,
                impact: typeof projectForm.impact === 'string' ? projectForm.impact.split('\n').map(t => t.trim()).filter(t => t) : projectForm.impact
            };
        }
        else if (modalType === 'cert') { path = 'certifications'; body = certForm; }
        else if (modalType === 'exp') { path = 'experience'; body = expForm; }
        else if (modalType === 'edu') { path = 'education'; body = eduForm; }

        let url = `${config.API_BASE_URL}/${path}${editingItem ? `/${editingItem.id}` : ''}`;
        let method = editingItem ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });
            if (res.ok) {
                setIsModalOpen(false);
                fetchData();
            }
        } catch (error) {
            console.error("Submit failed:", error);
        }
    };

    const handleDelete = async (type, id) => {
        if (!window.confirm("Are you sure?")) return;

        // Define paths mapping including all admin-manageable entities
        const paths = {
            blog: 'blogs',
            project: 'projects',
            cert: 'certifications',
            exp: 'experience',
            edu: 'education',
            contact: 'contact'
        };

        let path = paths[type] || 'blogs';

        try {
            const res = await fetch(`${config.API_BASE_URL}/${path}/${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchData();
            }
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    const sidebarItems = [
        { id: 'overview', label: 'Command Center', icon: LayoutDashboard },
        { id: 'contacts', label: 'Inquiries', icon: MessageSquare },
        { id: 'blogs', label: 'Archives', icon: FileText },
        { id: 'projects', label: 'Deployments', icon: FolderGit2 },
        { id: 'experience', label: 'Experience', icon: Briefcase },
        { id: 'education', label: 'Academic', icon: GraduationCap },
        { id: 'certs', label: 'Credentials', icon: Award },
        { id: 'settings', label: 'Core Variables', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-gray-50 bg-dot-pattern relative overflow-hidden flex flex-col font-sans">
            <Navbar />

            <div className="flex-1 flex max-w-[1700px] mx-auto w-full pt-32 px-6 lg:px-8 gap-8 pb-12">
                <aside className="w-80 hidden lg:block">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm sticky top-40">
                        <div className="mb-10">
                            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 mb-2">Systems Status</h2>
                            <p className="text-xl font-black text-gray-900 uppercase tracking-tighter">Fleet Control</p>
                        </div>
                        <nav className="space-y-2">
                            {sidebarItems.map(item => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${activeTab === item.id ? 'bg-gray-900 text-white shadow-xl' : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
                                        }`}
                                >
                                    <item.icon size={18} />
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                <main className="flex-1">
                    <div className="grid grid-cols-1 gap-8">
                        {/* Stats Hub */}
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {[
                                { label: 'Inquiries', value: contacts.length, icon: MessageSquare, color: 'text-blue-500' },
                                { label: 'Blogs', value: blogs.length, icon: FileText, color: 'text-red-500' },
                                { label: 'Works', value: projects.length, icon: FolderGit2, color: 'text-indigo-500' },
                                { label: 'Exps', value: exps.length, icon: Briefcase, color: 'text-orange-500' },
                                { label: 'Edus', value: edus.length, icon: GraduationCap, color: 'text-purple-500' },
                                { label: 'Certs', value: certs.length, icon: Award, color: 'text-yellow-600' }
                            ].map((stat, i) => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={stat.label}
                                    className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col justify-between"
                                >
                                    <div className={`w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center mb-4 ${stat.color}`}>
                                        <stat.icon size={20} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">{stat.label}</p>
                                        <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* System Health & Errors */}
                        <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 flex items-center gap-2">
                                    <ShieldAlert size={14} className="text-red-500" /> System Health Monitor
                                </h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Active Sync</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {certs.filter(c => !c.image || c.image.includes('placeholder')).length > 0 && (
                                    <div className="flex items-center gap-4 p-4 bg-red-50 rounded-2xl border border-red-100">
                                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-red-500">
                                            <Award size={16} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-red-900 uppercase">Credential Asset Error</p>
                                            <p className="text-[10px] text-red-700 font-bold uppercase tracking-tighter">
                                                {certs.filter(c => !c.image || c.image.includes('placeholder')).length} item(s) missing official badges
                                            </p>
                                        </div>
                                    </div>
                                )}
                                {contacts.length === 0 && (
                                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 opacity-60">
                                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-gray-400">
                                            <MessageSquare size={16} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-900 uppercase">Inquiry Pipeline</p>
                                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">No sync errors detected in CRM pipeline</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Workspace */}
                        <div className="bg-white rounded-[3.5rem] p-12 border border-gray-100 shadow-sm min-h-[700px]">
                            {activeTab === 'overview' && (
                                <div className="py-20 text-center">
                                    <h3 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-8 italic">System Root: Jishnu</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                                        <button onClick={() => handleOpenModal('blog')} className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:bg-gray-900 hover:text-white transition-all group">
                                            <FileText className="mx-auto mb-4 text-red-500 group-hover:text-white" />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Post Insight</span>
                                        </button>
                                        <button onClick={() => handleOpenModal('project')} className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:bg-gray-900 hover:text-white transition-all group">
                                            <FolderGit2 className="mx-auto mb-4 text-red-500 group-hover:text-white" />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Log Project</span>
                                        </button>
                                        <button onClick={() => handleOpenModal('exp')} className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:bg-gray-900 hover:text-white transition-all group">
                                            <Briefcase className="mx-auto mb-4 text-red-500 group-hover:text-white" />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Add Experience</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'contacts' && (
                                <div>
                                    <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-12">Incoming Inquiries</h3>
                                    <div className="space-y-4">
                                        {contacts.map(c => (
                                            <div key={c.id} className="p-8 bg-gray-50 rounded-[2.5rem] flex items-center justify-between group">
                                                <div>
                                                    <p className="font-black text-gray-900 uppercase">{c.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold mb-4">{c.email}</p>
                                                    <p className="text-gray-600 italic">"{c.message}"</p>
                                                </div>
                                                <button onClick={() => handleDelete('contact', c.id)} className="p-4 bg-white rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm">
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {['blogs', 'projects', 'experience', 'education', 'certs'].includes(activeTab) && (
                                <div>
                                    <div className="flex justify-between items-center mb-12">
                                        <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Manage {activeTab}</h3>
                                        <button
                                            onClick={() => handleOpenModal(activeTab === 'blogs' ? 'blog' : activeTab === 'projects' ? 'project' : activeTab === 'experience' ? 'exp' : activeTab === 'education' ? 'edu' : 'cert')}
                                            className="px-8 py-4 bg-gray-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-500 transition-all flex items-center gap-3"
                                        >
                                            <Plus size={16} /> Add Entry
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 gap-4">
                                        {(activeTab === 'blogs' ? blogs : activeTab === 'projects' ? projects : activeTab === 'experience' ? exps : activeTab === 'education' ? edus : certs).map(item => (
                                            <div key={item.id} className="p-6 border border-gray-100 rounded-[2rem] flex items-center gap-6 group hover:bg-gray-50 transition-all">
                                                <div className="w-16 h-16 rounded-2xl bg-gray-100 flex-shrink-0 flex items-center justify-center font-black text-gray-300">
                                                    {item.image ? <img src={item.image} className="w-full h-full object-cover rounded-2xl" onError={(e) => e.target.style.display = 'none'} /> : <Plus size={24} />}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-[9px] font-black text-red-500 uppercase tracking-widest">{item.year || item.date || item.issuer}</p>
                                                    <h4 className="text-lg font-black text-gray-900 uppercase tracking-tight">{item.title || item.name || item.role || item.degree}</h4>
                                                    <p className="text-xs text-gray-400 font-bold">{item.company || item.institution || item.client}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button onClick={() => handleOpenModal(activeTab === 'blogs' ? 'blog' : activeTab === 'projects' ? 'project' : activeTab === 'experience' ? 'exp' : activeTab === 'education' ? 'edu' : 'cert', item)} className="p-4 bg-white rounded-xl border border-gray-100 hover:bg-gray-900 hover:text-white transition-all"><Edit3 size={18} /></button>
                                                    <button onClick={() => handleDelete(activeTab === 'blogs' ? 'blog' : activeTab === 'projects' ? 'project' : activeTab === 'experience' ? 'exp' : activeTab === 'education' ? 'edu' : 'cert', item.id)} className="p-4 bg-white rounded-xl border border-gray-100 hover:bg-red-500 hover:text-white text-red-500 transition-all"><Trash2 size={18} /></button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>

            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-gray-900/60 backdrop-blur-md">
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3.5rem] p-12 relative shadow-2xl">
                            <button onClick={() => setIsModalOpen(false)} className="absolute top-10 right-10 p-4 rounded-full bg-gray-50 hover:bg-black hover:text-white"><X size={24} /></button>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 mb-2">Systems Entity Editor</h3>
                            <p className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-12">Edit Asset</p>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                {modalType === 'exp' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <input required value={expForm.role} onChange={e => setExpForm({ ...expForm, role: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-xl font-bold uppercase" placeholder="Job Title / Role" />
                                        <input required value={expForm.company} onChange={e => setExpForm({ ...expForm, company: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Company Name" />
                                        <input required value={expForm.year} onChange={e => setExpForm({ ...expForm, year: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Duration (e.g. 2024 - Present)" />
                                        <textarea required value={expForm.achievement} onChange={e => setExpForm({ ...expForm, achievement: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-light leading-relaxed" rows="3" placeholder="Core impact and achievements..." />
                                        <select value={expForm.type} onChange={e => setExpForm({ ...expForm, type: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold">
                                            <option value="Work">Full Time</option>
                                            <option value="Internship">Internship / Project</option>
                                        </select>
                                    </div>
                                )}

                                {modalType === 'edu' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <input required value={eduForm.degree} onChange={e => setEduForm({ ...eduForm, degree: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-xl font-bold uppercase" placeholder="Degree Name" />
                                        <input required value={eduForm.institution} onChange={e => setEduForm({ ...eduForm, institution: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="University / Institution" />
                                        <input required value={eduForm.year} onChange={e => setEduForm({ ...eduForm, year: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Graduation Year" />
                                        <input value={eduForm.grade} onChange={e => setEduForm({ ...eduForm, grade: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Grade / GPA (Optional)" />
                                        <textarea value={eduForm.description} onChange={e => setEduForm({ ...eduForm, description: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-light leading-relaxed" rows="3" placeholder="Key subjects or honors..." />
                                    </div>
                                )}

                                {modalType === 'blog' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <input required value={blogForm.title} onChange={e => setBlogForm({ ...blogForm, title: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-xl font-bold uppercase" placeholder="Blog Title" />
                                        <input required value={blogForm.category} onChange={e => setBlogForm({ ...blogForm, category: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Category" />
                                        <input required value={blogForm.readTime} onChange={e => setBlogForm({ ...blogForm, readTime: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Read Time" />
                                        <textarea required value={blogForm.excerpt} onChange={e => setBlogForm({ ...blogForm, excerpt: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg italic" rows="2" placeholder="Brief summary..." />
                                        <textarea required value={blogForm.content} onChange={e => setBlogForm({ ...blogForm, content: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-light" rows="10" placeholder="Full Markdown Content..." />
                                    </div>
                                )}

                                {modalType === 'project' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <input required value={projectForm.title} onChange={e => setProjectForm({ ...projectForm, title: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-xl font-bold uppercase" placeholder="Project Title" />
                                        <input required value={projectForm.client} onChange={e => setProjectForm({ ...projectForm, client: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Type (e.g. Enterprise)" />
                                        <input required value={projectForm.category} onChange={e => setProjectForm({ ...projectForm, category: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Category (e.g. ITSM)" />
                                        <textarea required value={projectForm.problem} onChange={e => setProjectForm({ ...projectForm, problem: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-light" rows="3" placeholder="The Challenge" />
                                        <textarea required value={projectForm.solution} onChange={e => setProjectForm({ ...projectForm, solution: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-light" rows="3" placeholder="The Solution" />
                                    </div>
                                )}

                                {modalType === 'cert' && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <input required value={certForm.name} onChange={e => setCertForm({ ...certForm, name: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-xl font-bold uppercase" placeholder="Credential Name" />
                                        <select required value={certForm.category} onChange={e => setCertForm({ ...certForm, category: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold">
                                            <option value="Professional">Professional Certification (Top Section)</option>
                                            <option value="Badge">Technical Badge (Bottom Section)</option>
                                        </select>
                                        <input required value={certForm.issuer} onChange={e => setCertForm({ ...certForm, issuer: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Issuer (e.g. Freshworks)" />
                                        <input required value={certForm.year} onChange={e => setCertForm({ ...certForm, year: e.target.value })} className="bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-lg font-bold" placeholder="Year" />
                                        <input value={certForm.image} onChange={e => setCertForm({ ...certForm, image: e.target.value })} className="md:col-span-2 bg-transparent border-b-2 border-gray-100 py-4 focus:outline-none focus:border-red-500 text-sm font-mono text-gray-400" placeholder="Image URL (Badge URL)" />
                                    </div>
                                )}

                                <div className="pt-10 flex justify-end gap-6 border-t border-gray-100">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-10 py-5 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-400">Cancel</button>
                                    <button type="submit" className="flex items-center gap-4 px-12 py-5 bg-gray-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-500 transition-all shadow-xl">
                                        <Save size={16} /> Save Changes
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
};

export default AdminDashboard;
