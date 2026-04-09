import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Users, BookOpen, GraduationCap, Award, BarChart3, Search, Filter, Download, MoreVertical, Plus, CheckCircle2, AlertCircle, PieChart, TrendingUp, Globe, Loader2, Target, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { NetworkMatrix } from '../../components/3d/NetworkMatrix';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const StatCard = ({ title, value, subtitle, icon: Icon, colorClass, delay }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="glass-neon p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-all"
    >
        <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full -mr-10 -mt-10 ${colorClass.split(' ')[0]}`}></div>
        <div className="flex items-center justify-between mb-4 relative z-10">
            <div className={`p-3 rounded-2xl ${colorClass}`}>
                <Icon className="h-6 w-6" />
            </div>
            <MoreVertical className="h-5 w-5 text-slate-600 cursor-pointer" />
        </div>
        <div className="relative z-10">
            <h3 className="text-slate-400 text-sm font-black uppercase tracking-widest mb-1">{title}</h3>
            <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white tracking-tighter">{value}</span>
                <span className="text-xs font-bold text-emerald-400">{subtitle}</span>
            </div>
        </div>
    </motion.div>
);

const FacultyOverview = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await api.get('/faculty/analytics');
                setAnalytics(res.data);
            } catch (err) {
                console.error("Failed to fetch faculty analytics", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    const chartData = analytics?.performance_trends?.map(item => ({
        name: item.period,
        score: item.avg_score,
        interviews: item.total_interviews
    })) || [];

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto pb-20 relative">
            {/* Dynamic Mesh Background */}
            <div className="fixed inset-0 bg-mesh opacity-30 pointer-events-none"></div>

            <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 bg-slate-900/40 p-10 rounded-[3rem] border border-slate-800/50 backdrop-blur-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                    <div className="absolute inset-0 z-0 opacity-40">
                        <Canvas camera={{ position: [0, 0, 5] }}>
                            <NetworkMatrix />
                        </Canvas>
                    </div>
                    
                    <div className="relative z-10">
                        <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">Global <span className="neon-text">Entity Telemetry</span></h1>
                        <p className="text-slate-400 font-light flex items-center gap-2 text-lg">
                            <Globe className="h-5 w-5 text-cyan-400" /> Overseeing recursive student throughput and placement heuristics.
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-4 relative z-10">
                        <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-2xl font-black tracking-widest uppercase transition-all glow-cyan flex items-center gap-2 active:scale-95 leading-none">
                            <Plus className="h-5 w-5" /> Deploy Invite
                        </button>
                        <button className="glass-neon p-4 rounded-2xl hover:bg-slate-800 transition-all border-slate-700">
                            <Download className="h-6 w-6 text-slate-400" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard 
                        title="Total Students" 
                        value={analytics?.total_students || 0} 
                        subtitle="+12% epoch"
                        icon={Users}
                        colorClass="bg-indigo-900/40 text-indigo-400 border-indigo-500/50 glow-indigo"
                        delay={0.1}
                    />
                    <StatCard 
                        title="Active Sessions" 
                        value={analytics?.active_sessions || 0} 
                        subtitle="Live Matrix"
                        icon={Target}
                        colorClass="bg-cyan-900/40 text-cyan-400 border-cyan-500/50 glow-cyan"
                        delay={0.2}
                    />
                    <StatCard 
                        title="Risk Alerts" 
                        value={analytics?.risk_count || 0} 
                        subtitle="Anomalies Found"
                        icon={AlertTriangle}
                        colorClass="bg-pink-900/40 text-pink-400 border-pink-500/50 glow-pink"
                        delay={0.3}
                    />
                    <StatCard 
                        title="Success Vector" 
                        value={`${analytics?.avg_readiness || 0}%`} 
                        subtitle="System Avg"
                        icon={TrendingUp}
                        colorClass="bg-purple-900/40 text-purple-400 border-purple-500/50 glow-purple"
                        delay={0.4}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 glass-neon p-10 rounded-[3rem] border-slate-800">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-xl font-black text-white uppercase tracking-wider">Performance Evolution</h3>
                                <p className="text-slate-500 text-sm">Aggregate readiness trajectories over multiple epochs.</p>
                            </div>
                            <div className="flex gap-2">
                                <span className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"></span>
                                <span className="w-3 h-3 rounded-full bg-slate-700"></span>
                            </div>
                        </div>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                    <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                                    <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                                        itemStyle={{ color: '#06b6d4' }}
                                    />
                                    <Area type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="glass-neon p-10 rounded-[3rem] border-slate-800">
                        <h3 className="text-xl font-black text-white uppercase tracking-wider mb-8">Alert Frequency</h3>
                        <div className="space-y-8">
                            {[
                                { label: 'Semantic Drift', value: 78, color: 'bg-cyan-500' },
                                { label: 'Latency Burst', value: 45, color: 'bg-purple-500' },
                                { label: 'Vocal Fillers', value: 92, color: 'bg-indigo-500' },
                                { label: 'Neural Disconnect', value: 12, color: 'bg-pink-500' }
                            ].map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between mb-3">
                                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                                        <span className="text-sm font-black text-white">{item.value}%</span>
                                    </div>
                                    <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.value}%` }}
                                            transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                            className={`h-full ${item.color} shadow-[0_0_15px_rgba(255,255,255,0.1)]`}
                                        ></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default FacultyOverview;
