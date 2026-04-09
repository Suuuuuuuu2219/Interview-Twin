import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { AIGlowingOrb } from '../../components/3d/AIGlowingOrb';
import { BrainCircuit, Sparkles, Shield, Cpu, ArrowRight, Zap } from 'lucide-react';

const Landing = () => {
    const { scrollYProgress } = useScroll();
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <div className="min-h-screen bg-[#09090b] text-slate-100 overflow-hidden selection:bg-cyan-500/30">
            
            {/* Background 3D Canvas Layer */}
            <div className="fixed inset-0 z-0 opacity-60 pointer-events-none">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} color="#8b5cf6" />
                    <pointLight position={[-10, -10, -5]} intensity={2} color="#06b6d4" />
                    <AIGlowingOrb />
                </Canvas>
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 w-full z-50 glass-neon border-b-0">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <BrainCircuit className="h-8 w-8 text-cyan-400" />
                        <span className="text-xl font-black tracking-tighter text-white">Interview<span className="neon-text">Twin</span></span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 font-medium text-sm">
                        <a href="#features" className="text-slate-300 hover:text-cyan-400 transition-colors">Platform Architecture</a>
                        <a href="#engine" className="text-slate-300 hover:text-purple-400 transition-colors">Neural Engine</a>
                        <Link to="/login" className="text-white hover:text-slate-200 transition-colors">Sign In</Link>
                        <Link to="/register" className="bg-slate-800 border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800/80 px-6 py-2.5 rounded-full transition-all glow-cyan text-cyan-50">
                            Initialize Protocol
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 pt-32 pb-20 px-6 sm:pt-40 sm:pb-24 lg:pb-32">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div style={{ y: y1, opacity }} className="max-w-4xl mx-auto">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, type: "spring" }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-neon mb-8 text-sm font-semibold text-cyan-300 border-cyan-500/30"
                        >
                            <Sparkles className="h-4 w-4" /> Version 2.0 Alpha Protocol Active
                        </motion.div>
                        
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-5xl sm:text-6xl md:text-7xl font-black mb-8 leading-tight tracking-tighter"
                        >
                            Next Generation <br/>
                            <span className="neon-text">Adaptive UI Copilot</span>
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl mx-auto font-light"
                        >
                            Experience the visually stunning, highly interactive dark-mode SaaS architecture built exclusively for the modern Web3 generation of placement engines.
                        </motion.p>
                        
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                        >
                            <Link to="/register" className="group relative w-full sm:w-auto overflow-hidden bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-4 px-10 rounded-full transition-all glow-cyan hover:scale-105">
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    Authenticate System <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </main>

            {/* Features (Scrollytelling Parallax) */}
            <section id="features" className="relative z-10 py-32 px-6 min-h-screen flex items-center">
                <div className="max-w-7xl mx-auto w-full">
                    <motion.div style={{ y: y2 }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="glass-neon glass-neon-hover p-10 rounded-3xl group">
                            <div className="w-14 h-14 bg-cyan-900/50 rounded-2xl flex items-center justify-center mb-6 border border-cyan-700/50 group-hover:glow-cyan transition-all">
                                <Cpu className="h-7 w-7 text-cyan-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Neural Rendering</h3>
                            <p className="text-slate-400 leading-relaxed font-light">Custom React Three Fiber geometry executing deeply distorted mesh variables directly via your GPU.</p>
                        </div>
                        <div className="glass-neon glass-neon-hover p-10 rounded-3xl group border-purple-500/20">
                            <div className="w-14 h-14 bg-purple-900/50 rounded-2xl flex items-center justify-center mb-6 border border-purple-700/50 group-hover:glow-purple transition-all">
                                <Zap className="h-7 w-7 text-purple-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Adaptive Physics</h3>
                            <p className="text-slate-400 leading-relaxed font-light">Waveform sphere elements visibly warp their structural matrices sequentially tied to active LLM inference processing constraints.</p>
                        </div>
                        <div className="glass-neon glass-neon-hover p-10 rounded-3xl group border-pink-500/20">
                            <div className="w-14 h-14 bg-pink-900/50 rounded-2xl flex items-center justify-center mb-6 border border-pink-700/50 group-hover:glow-pink transition-all">
                                <Shield className="h-7 w-7 text-pink-400" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">Glassmorphic Substrate</h3>
                            <p className="text-slate-400 leading-relaxed font-light">Vibrant backdrop blurring intersecting softly mapped neon gradient halos projecting hyper-premium Web3 aesthetics.</p>
                        </div>
                    </motion.div>
                </div>
            </section>
            
        </div>
    );
};

export default Landing;
