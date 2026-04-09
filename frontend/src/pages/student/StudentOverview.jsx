import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../api/axios';
import { motion } from 'framer-motion';
import { Target, TrendingUp, AlertTriangle, Zap, BarChart as BarChartIcon, Rocket, FileUp, Cpu, ChevronRight } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { DataSphere } from '../../components/3d/DataSphere';
import { LoadingGeometry } from '../../components/3d/LoadingGeometry';
import { NetworkMatrix } from '../../components/3d/NetworkMatrix';
import { ScannerCube } from '../../components/3d/ScannerCube';

const StatCard = ({ title, value, subtitle, icon: Icon, colorClass, delay }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ y: -5, scale: 1.02 }}
        className="glass-neon glass-neon-hover p-6 rounded-2xl flex items-center gap-5 transition-all duration-300 group relative z-10"
    >
        <div className={`p-4 rounded-2xl border ${colorClass}`}>
            <Icon className="h-7 w-7" />
        </div>
        <div>
            <p className="text-xs font-black text-slate-400 mb-1 tracking-widest uppercase">{title}</p>
            <p className="text-3xl font-black text-white">{value}</p>
            {subtitle && <p className="text-xs font-medium text-slate-500 mt-1">{subtitle}</p>}
        </div>
    </motion.div>
);

const StudentOverview = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await api.get('/results');
                setData(res.data);
            } catch (error) {
                console.error("Error fetching results", error);
            } finally {
                setLoading(false);
            }
        };
        fetchResults();
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[60vh] flex-col gap-8">
            <div className="h-64 w-64">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <LoadingGeometry />
                </Canvas>
            </div>
            <h3 className="text-xl font-black text-cyan-400 animate-pulse tracking-widest uppercase glow-cyan">Synchronizing Neural Cache</h3>
        </div>
    );

    const latest = data?.latest;
    const history = data?.history || [];
    
    // Prepare chart data
    const chartData = history.map((item, index) => ({
        name: `Epoch ${index + 1}`,
        score: item.score,
        confidence: item.confidence
    }));

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto pb-10 relative">
            {/* Background 3D Data Sphere */}
            <div className="fixed top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] opacity-40 pointer-events-none z-0 mix-blend-screen">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <DataSphere />
                </Canvas>
            </div>

            {/* Subtle Network Matrix Background */}
            <div className="fixed inset-0 opacity-20 pointer-events-none z-0">
                <Canvas camera={{ position: [0, 0, 10] }}>
                    <NetworkMatrix />
                </Canvas>
            </div>

            <div className="relative z-10">
                <h1 className="text-3xl font-black text-white mb-2 tracking-tight">System Telemetry <span className="neon-text">Overview</span></h1>
                <p className="text-slate-400 mb-10 font-light">Real-time heuristics representing your historical assessment trajectories.</p>
                
                {!latest ? (
                    <div className="glass-neon text-center py-16 border-dashed border-2 rounded-3xl min-h-[400px] flex flex-col justify-center">
                        <motion.div 
                            animate={{ y: [0, -10, 0] }} 
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                            className="w-48 h-48 mx-auto mb-6 relative"
                        >
                            <Canvas camera={{ position: [0, 0, 3] }}>
                                <ambientLight intensity={0.5} />
                                <pointLight position={[10, 10, 10]} />
                                <ScannerCube />
                            </Canvas>
                        </motion.div>
                        <h3 className="text-3xl font-black text-white mb-3">Awaiting Epoch Data</h3>
                        <p className="text-slate-400 max-w-lg mx-auto mb-6 text-lg font-light">
                            The neural matrix contains no logged sessions. Initiate the Adaptive Copilot sequence to begin telemetry mapping.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                            {/* Quick Action: Practice */}
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="lg:col-span-2 glass-neon p-10 rounded-[2.5rem] border-cyan-500/20 relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-600/10 transition-colors"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="p-4 bg-cyan-900/30 rounded-2xl border border-cyan-500/30 glow-cyan">
                                            <Cpu className="h-8 w-8 text-cyan-400" />
                                        </div>
                                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Initialize <span className="neon-text">Copilot</span></h3>
                                    </div>
                                    <p className="text-slate-400 mb-8 max-w-xl font-light text-lg leading-relaxed">
                                        Deploy our most advanced generative agent to simulate high-fidelity industrial interviews tailored to your exact neural expertise.
                                    </p>
                                    <Link to="/student/practice" className="inline-flex items-center gap-3 bg-cyan-600 hover:bg-cyan-500 text-white font-black px-10 py-5 rounded-2xl transition-all glow-cyan uppercase tracking-widest text-sm active:scale-95 group/btn">
                                        Access Matrix Gate
                                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>

                            {/* Quick Action: Resume */}
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                                className="glass-neon p-10 rounded-[2.5rem] border-purple-500/20 relative overflow-hidden group flex flex-col justify-between"
                            >
                                <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/5 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-600/10 transition-colors"></div>
                                <div className="relative z-10">
                                    <div className="p-4 bg-purple-900/30 rounded-2xl border border-purple-500/30 glow-purple w-fit mb-6">
                                        <FileUp className="h-8 w-8 text-purple-400" />
                                    </div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">Vector <span className="text-purple-400 group-hover:drop-shadow-[0_0_10px_rgba(192,132,252,0.5)] transition-all">Scan</span></h3>
                                    <p className="text-slate-400 mb-8 font-light leading-relaxed">
                                        Parse your latest identity document for heuristic match percentage.
                                    </p>
                                </div>
                                <Link to="/student/resume" className="w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-black px-6 py-4 rounded-2xl transition-all border border-slate-700 uppercase tracking-widest text-xs active:scale-95">
                                    Update Vector File
                                </Link>
                            </motion.div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                            <StatCard 
                                title="Semantic Score" 
                                value={`${latest.score}%`} 
                                subtitle="Latest neural match"
                                icon={Target}
                                colorClass="bg-cyan-900/40 text-cyan-400 border-cyan-500/50 group-hover:glow-cyan"
                                delay={0.1}
                            />
                            <StatCard 
                                title="Confidence Vector" 
                                value={`${latest.confidence}%`} 
                                subtitle="Based on delivery speed"
                                icon={Zap}
                                colorClass="bg-purple-900/40 text-purple-400 border-purple-500/50 group-hover:glow-purple"
                                delay={0.2}
                            />
                            <StatCard 
                                title="Velocity Input" 
                                value={`${latest.wpm}`} 
                                subtitle="Words processed per minute"
                                icon={TrendingUp}
                                colorClass="bg-emerald-900/40 text-emerald-400 border-emerald-500/50 group-hover:glow-emerald"
                                delay={0.3}
                            />
                            <StatCard 
                                title="Anomalies" 
                                value={latest.filler_count} 
                                subtitle="Redundant vocal fillers"
                                icon={AlertTriangle}
                                colorClass="bg-amber-900/40 text-amber-400 border-amber-500/50 group-hover:glow-amber"
                                delay={0.4}
                            />
                        </div>

                        <div className="glass-neon p-8 rounded-3xl group mb-10 backdrop-blur-3xl bg-slate-900/80">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black text-white"><span className="neon-text">Epoch Progression</span> Array</h3>
                            </div>
                            <div className="h-[350px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6}/>
                                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#334155" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 700}} dy={15} />
                                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 700}} />
                                        <Tooltip 
                                            contentStyle={{backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '16px', color: '#fff'}} 
                                            itemStyle={{color: '#06b6d4', fontWeight: 900}}
                                        />
                                        <Area type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" activeDot={{r: 8, strokeWidth: 0, fill: '#06b6d4'}} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </motion.div>
    );
};

export default StudentOverview;
