import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, Users, GraduationCap, ShieldCheck, Cpu, Target, UserCircle } from 'lucide-react';

const StudentDirectory = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const res = await api.get('/students');
                setStudents(res.data);
            } catch (error) {
                console.error("Error fetching students", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStudents();
    }, []);

    const filteredStudents = students.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        s.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
            <div className="w-16 h-16 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin glow-cyan"></div>
            <p className="text-cyan-400 font-black uppercase tracking-[0.3em] text-xs">Querying Entity Database...</p>
        </div>
    );

    return (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-7xl mx-auto pb-20 relative">
            {/* Dynamic Background Mesh */}
            <div className="fixed inset-0 bg-mesh opacity-20 pointer-events-none"></div>

            <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 text-cyan-400 mb-2">
                            <ShieldCheck className="h-5 w-5" />
                            <span className="text-xs font-black uppercase tracking-[0.2em]">Verified Administrator Access</span>
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tighter">Entity <span className="neon-text">Directory</span></h1>
                        <p className="text-slate-400 font-light text-lg">Detailed telemetry and performance history for all registered student nodes.</p>
                    </div>

                    <div className="relative group w-full md:w-96">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none group-focus-within:text-cyan-400 transition-colors">
                            <Search className="h-5 w-5 text-slate-500" />
                        </div>
                        <input
                            type="text"
                            className="bg-slate-900/60 border border-slate-700/50 text-white rounded-2xl w-full py-4 pl-12 pr-6 focus:outline-none focus:ring-4 focus:ring-cyan-500/10 focus:border-cyan-500/50 transition-all font-bold placeholder:text-slate-600 shadow-inner"
                            placeholder="Search by name or email hash..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="glass-neon rounded-[2.5rem] overflow-hidden border-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-3xl bg-slate-950/40">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-900/80 text-cyan-400 text-xs uppercase font-black tracking-[0.2em]">
                                    <th className="p-8 border-b border-slate-800/50">Subject Identity</th>
                                    <th className="p-8 border-b border-slate-800/50">Communication Axis</th>
                                    <th className="p-8 border-b border-slate-800/50 text-center">Status</th>
                                    <th className="p-8 border-b border-slate-800/50 text-right">Telemetry Matrix</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50 text-slate-300">
                                <AnimatePresence>
                                    {filteredStudents.length > 0 ? filteredStudents.map((student, i) => (
                                        <motion.tr 
                                            key={student.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="group hover:bg-cyan-900/10 transition-all cursor-default"
                                        >
                                            <td className="p-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 font-black text-xl group-hover:glow-cyan group-hover:border-cyan-500/50 transition-all">
                                                        {student.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wider">{student.name}</p>
                                                        <p className="text-xs font-bold text-slate-500 tracking-widest uppercase">Node ID: {student.id.toString(16).toUpperCase()}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-8 font-light text-slate-400 group-hover:text-slate-200 transition-colors">
                                                {student.email}
                                            </td>
                                            <td className="p-8 text-center">
                                                <span className="bg-emerald-900/30 text-emerald-400 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/30 glow-emerald">
                                                    Active
                                                </span>
                                            </td>
                                            <td className="p-8 text-right">
                                                <Link 
                                                    to={`/faculty/students/${student.id}`} 
                                                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-cyan-600 text-white font-black px-6 py-3 rounded-xl border border-slate-700 transition-all active:scale-95 group-hover:glow-cyan group-hover:border-cyan-500/50 uppercase tracking-widest text-[10px]"
                                                >
                                                    Deconstruct <ChevronRight className="h-4 w-4" />
                                                </Link>
                                            </td>
                                        </motion.tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="4" className="p-20 text-center relative overflow-hidden">
                                                <div className="relative z-10 flex flex-col items-center gap-4">
                                                    <div className="p-6 bg-slate-900 rounded-full border border-slate-800">
                                                        <Cpu className="h-10 w-10 text-slate-700" />
                                                    </div>
                                                    <p className="text-slate-500 font-light text-lg italic max-w-sm">No student entities found matching these dimensional parameters in the directory core.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default StudentDirectory;
