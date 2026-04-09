import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Target, Zap, TrendingUp, AlertTriangle, ChevronRight, Database, Download } from 'lucide-react';

const ResultsHistory = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/history');
                setHistory(res.data.reverse()); // latest first
            } catch (error) {
                console.error("Error fetching history", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    if (loading) return (
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
            <div className="w-16 h-16 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin glow-cyan"></div>
            <p className="text-cyan-400 font-black uppercase tracking-[0.3em] text-xs">Decrypting Neural Archives...</p>
        </div>
    );

    return (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto pb-20 relative">
            {/* Dynamic Background Mesh */}
            <div className="fixed inset-0 bg-mesh opacity-20 pointer-events-none"></div>

            <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 text-purple-400 mb-2">
                            <Clock className="h-5 w-5" />
                            <span className="text-xs font-black uppercase tracking-[0.2em]">Temporal Session Log</span>
                        </div>
                        <h1 className="text-5xl font-black text-white tracking-tighter">Epoch <span className="neon-text">History</span> Archive</h1>
                        <p className="text-slate-400 font-light text-lg max-w-2xl">Review your previous dimensional assessment throughput and track your algorithmic evolution over multiple epochs.</p>
                    </div>

                    <button className="bg-slate-900 hover:bg-slate-800 text-white font-black px-8 py-4 rounded-2xl border border-slate-700 transition-all active:scale-95 flex items-center gap-3 uppercase tracking-widest text-xs">
                        <Download className="h-5 w-5 text-cyan-400" /> Export All Data
                    </button>
                </div>

                {history.length === 0 ? (
                    <div className="glass-neon p-24 rounded-[3.5rem] text-center border-dashed border-slate-800 bg-slate-950/40 backdrop-blur-3xl flex flex-col items-center gap-6">
                        <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-700">
                            <Database className="h-12 w-12" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Archives Empty</h3>
                            <p className="text-slate-500 font-light max-w-sm">The neural matrix contains no logged sessions. Initiate the Adaptive Copilot protocol to begin mapping semantic matrices.</p>
                        </div>
                    </div>
                ) : (
                    <div className="glass-neon rounded-[2.5rem] overflow-hidden border-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-3xl bg-slate-950/40">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-900/80 text-cyan-400 text-xs uppercase font-black tracking-[0.2em]">
                                        <th className="p-8 border-b border-slate-800/50">Epoch Node (Timestamp)</th>
                                        <th className="p-8 border-b border-slate-800/50 text-center">Semantic Resonance</th>
                                        <th className="p-8 border-b border-slate-800/50 text-center">Confidence Vector</th>
                                        <th className="p-8 border-b border-slate-800/50 text-center">Throughput (WPM)</th>
                                        <th className="p-8 border-b border-slate-800/50 text-center">Neural Anomalies</th>
                                        <th className="p-8 border-b border-slate-800/50 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/50 text-slate-300">
                                    <AnimatePresence>
                                        {history.map((session, idx) => {
                                            const date = new Date(session.created_at).toLocaleString('en-US', {
                                                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                            });
                                            const r = session.result;
                                            if (!r) return null;
                                            return (
                                                <motion.tr 
                                                    key={session.id}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: idx * 0.05 }}
                                                    className="group hover:bg-cyan-900/10 transition-all cursor-default"
                                                >
                                                    <td className="p-8 whitespace-nowrap">
                                                        <div className="flex items-center gap-3">
                                                            <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/50 transition-all">
                                                                <Clock className="h-4 w-4" />
                                                            </div>
                                                            <span className="font-bold text-slate-400 group-hover:text-white transition-colors">{date}</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-8 text-center">
                                                        <div className={`text-3xl font-black tabular-nums tracking-tighter ${r.score >= 70 ? 'text-cyan-400 glow-cyan' : 'text-purple-400'}`}>
                                                            {r.score}<span className="text-xs text-slate-600 font-medium ml-1">%</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-8 text-center font-black">
                                                        <span className="bg-purple-900/30 text-purple-400 px-4 py-1.5 rounded-full text-[10px] font-black border border-purple-500/30 glow-purple uppercase tracking-widest">
                                                            {r.confidence}% Match
                                                        </span>
                                                    </td>
                                                    <td className="p-8 text-center">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <TrendingUp className="h-4 w-4 text-emerald-400" />
                                                            <span className="font-black text-white text-lg">{r.wpm}</span>
                                                        </div>
                                                    </td>
                                                    <td className="p-8 text-center">
                                                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${r.filler_count > 5 ? 'bg-pink-900/30 text-pink-400 border-pink-500/30 glow-pink' : 'bg-slate-900/40 text-slate-500 border-slate-800'}`}>
                                                            {r.filler_count > 0 && <AlertTriangle className="h-3 w-3" />}
                                                            {r.filler_count} Signals
                                                        </div>
                                                    </td>
                                                    <td className="p-8 text-right">
                                                        <button className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-600 text-slate-500 hover:text-white border border-slate-800 hover:border-cyan-500/50 transition-all active:scale-90">
                                                            <ChevronRight className="h-5 w-5" />
                                                        </button>
                                                    </td>
                                                </motion.tr>
                                            );
                                        })}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default ResultsHistory;
