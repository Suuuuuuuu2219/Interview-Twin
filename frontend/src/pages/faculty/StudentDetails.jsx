import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, UserCircle, ShieldCheck, Mail, Calendar, Target, Zap, TrendingUp, AlertTriangle, FileText, ChevronRight, Activity } from 'lucide-react';

const StudentDetails = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudentDetails = async () => {
            try {
                const res = await api.get(`/student/${id}`);
                setData(res.data);
            } catch (error) {
                console.error("Error fetching student details", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStudentDetails();
    }, [id]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
            <div className="w-16 h-16 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin glow-purple"></div>
            <p className="text-purple-400 font-black uppercase tracking-[0.3em] text-xs">Parsing Subject Telemetry...</p>
        </div>
    );

    if (!data) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
            <AlertTriangle className="h-16 w-16 text-pink-500 mb-4" />
            <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Subject Not Found</h2>
            <Link to="/faculty/students" className="text-cyan-400 font-bold hover:underline">Return to Directory</Link>
        </div>
    );

    return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-7xl mx-auto pb-20 relative">
            {/* Dynamic Background Mesh */}
            <div className="fixed inset-0 bg-mesh opacity-20 pointer-events-none"></div>

            <div className="relative z-10">
                <Link to="/faculty/students" className="inline-flex items-center gap-2 text-slate-500 hover:text-cyan-400 mb-10 font-bold transition-all uppercase tracking-widest text-xs group">
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Matrix Directory
                </Link>

                <div className="flex flex-col lg:flex-row gap-10 items-start mb-16">
                    <div className="glass-neon p-12 rounded-[3rem] border-slate-800 bg-slate-950/40 backdrop-blur-3xl w-full lg:w-96 flex flex-col items-center text-center">
                        <div className="w-32 h-32 rounded-[2.5rem] bg-slate-900 border border-slate-700 flex items-center justify-center text-cyan-400 font-black text-5xl mb-8 shadow-2xl relative">
                            <div className="absolute inset-0 bg-cyan-500/10 rounded-[2.5rem] blur-xl"></div>
                            {data.student.name.charAt(0)}
                        </div>
                        <h1 className="text-3xl font-black text-white mb-2 tracking-tighter uppercase">{data.student.name}</h1>
                        <p className="text-slate-400 font-light flex items-center gap-2 mb-8">
                            <Mail className="h-4 w-4" /> {data.student.email}
                        </p>
                        <div className="w-full flex flex-col gap-3">
                            <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocol Stance</span>
                                <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">Compliant</span>
                            </div>
                            <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Risk Level</span>
                                <span className="text-xs font-black text-cyan-400 uppercase tracking-widest">Nominal</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 w-full space-y-10">
                        <div className="glass-neon p-10 rounded-[3rem] border-slate-800 bg-slate-950/40 backdrop-blur-3xl">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="p-3 rounded-xl bg-cyan-900/30 border border-cyan-500/30 text-cyan-400 glow-cyan">
                                    <Activity className="h-6 w-6" />
                                </div>
                                <h3 className="text-2xl font-black text-white tracking-tighter uppercase">Subject <span className="neon-text">Epoch History</span></h3>
                            </div>

                            {data.history.length === 0 ? (
                                <div className="p-16 text-center border-2 border-dashed border-slate-800 rounded-[2.5rem] text-slate-600 italic">
                                    No assessment throughput recorded for this entity.
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="text-slate-500 text-[10px] uppercase font-black tracking-[0.25em]">
                                                <th className="pb-6 border-b border-slate-800/50">Timestamp</th>
                                                <th className="pb-6 border-b border-slate-800/50 text-center">Resonance</th>
                                                <th className="pb-6 border-b border-slate-800/50 text-center">Confidence</th>
                                                <th className="pb-6 border-b border-slate-800/50 text-center">Throughput</th>
                                                <th className="pb-6 border-b border-slate-800/50 text-right">Anomalies</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-800/50">
                                            {data.history.map((session, i) => {
                                                const date = new Date(session.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                                                const r = session.result;
                                                return (
                                                    <tr key={session.id} className="group hover:bg-cyan-900/10 transition-colors">
                                                        <td className="py-6 font-bold text-slate-400 group-hover:text-white transition-colors">{date}</td>
                                                        <td className="py-6 text-center">
                                                            <div className={`text-2xl font-black tabular-nums ${r.score >= 70 ? 'text-cyan-400 glow-cyan' : 'text-purple-400'}`}>
                                                                {r.score}%
                                                            </div>
                                                        </td>
                                                        <td className="py-6 text-center font-black">
                                                            <span className="bg-purple-900/30 text-purple-400 px-3 py-1 rounded-full text-[10px] border border-purple-500/30 glow-purple uppercase tracking-widest">
                                                                {r.confidence}% Match
                                                            </span>
                                                        </td>
                                                        <td className="py-6 text-center">
                                                            <span className="font-bold text-white text-lg">{r.wpm}</span>
                                                            <span className="text-[10px] text-slate-600 block uppercase font-black tracking-widest">WPM</span>
                                                        </td>
                                                        <td className="py-6 text-right">
                                                            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${r.filler_count > 5 ? 'bg-pink-900/30 text-pink-400 border-pink-500/30 glow-pink' : 'bg-slate-900/40 text-slate-500 border-slate-800'}`}>
                                                                {r.filler_count} Signals
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default StudentDetails;
