import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, Float, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mic, FileText, BarChart3, Users, ChevronRight, Sparkles, Zap, Shield, Target } from 'lucide-react';
import { AIGlowingOrb } from '../components/3d/AIGlowingOrb';
import { FloatingGeometry } from '../components/3d/FloatingGeometry';

const FeatureCard = ({ icon: Icon, title, description, delay, color }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        whileHover={{ y: -10 }}
        className="glass-neon p-8 rounded-[2.5rem] border-slate-700/50 group relative overflow-hidden"
    >
        <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}-500/10 blur-[50px] -translate-y-1/2 translate-x-1/2`}></div>
        <div className={`bg-${color}-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-${color}-500/30 group-hover:scale-110 transition-transform duration-500`}>
            <Icon className={`text-${color}-400 h-8 w-8`} />
        </div>
        <h3 className="text-2xl font-black mb-4 text-white tracking-tight">{title}</h3>
        <p className="text-slate-400 leading-relaxed font-light">{description}</p>
    </motion.div>
);

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-[#060608] min-h-screen relative overflow-hidden text-slate-100">
            {/* Dynamic Mesh Background */}
            <div className="fixed inset-0 bg-mesh opacity-40 mix-blend-screen pointer-events-none"></div>

            {/* Ambient Background Orbs */}
            <div className="fixed top-[-10%] left-[-10%] w-[60%] h-[60%] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse-slow"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse-slow"></div>
            <div className="fixed top-[20%] right-[-5%] w-[40%] h-[40%] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '-2s' }}></div>
            <div className="fixed bottom-[20%] left-[-5%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '-4s' }}></div>

            {/* Background 3D Elements */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
                <Canvas camera={{ position: [0, 0, 20] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <FloatingGeometry position={[-10, 5, -5]} color="#06b6d4" />
                    <FloatingGeometry position={[12, -8, -2]} color="#8b5cf6" />
                    <FloatingGeometry position={[-8, -12, 0]} color="#ec4899" />
                </Canvas>
            </div>

            {/* Hero Section */}
            <section className="relative pt-40 pb-32 lg:pt-60 lg:pb-48 z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col items-center text-center">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass-neon border-cyan-500/30 mb-10 glow-cyan"
                        >
                            <Sparkles className="w-4 h-4 text-cyan-400" />
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">Next-Gen Neural Placement Engine</span>
                        </motion.div>

                        <motion.h1 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-6xl lg:text-9xl font-black tracking-tighter text-white mb-8 leading-[0.9]"
                        >
                            Master your <br/>
                            <span className="neon-text italic">Interviews</span> with AI.
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl text-slate-400 mb-12 max-w-2xl leading-relaxed font-light"
                        >
                            Deploy high-fidelity simulation protocols to decode recruiter heuristics and maximize your semantic resonance. 
                            The ultimate neural interface for career acceleration.
                        </motion.p>
                        
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-6 mb-24"
                        >
                            <button 
                                onClick={() => navigate('/register')} 
                                className="bg-cyan-600 hover:bg-cyan-500 text-white font-black px-12 py-5 rounded-2xl transition-all glow-cyan uppercase tracking-widest text-sm flex items-center gap-3 active:scale-95"
                            >
                                Initialize Pipeline
                                <ChevronRight className="w-5 h-5" />
                            </button>
                            <button 
                                onClick={() => navigate('/login')} 
                                className="glass-neon hover:bg-slate-800 text-white font-black px-12 py-5 rounded-2xl transition-all border-slate-700/50 uppercase tracking-widest text-sm active:scale-95"
                            >
                                Authenticate
                            </button>
                        </motion.div>

                        {/* 3D Orb Visualization */}
                        <div className="w-full h-[600px] relative mt-[-100px] pointer-events-none">
                            <Canvas>
                                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                                <ambientLight intensity={0.5} />
                                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0.5} fade speed={2} />
                                <AIGlowingOrb />
                            </Canvas>
                            {/* Overlay glow for the orb */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent z-20"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Scrollytelling Features */}
            <section id="features" className="py-32 relative z-10 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <FeatureCard 
                            icon={Mic}
                            title="Neural Voice Mapping"
                            description="Real-time heuristic analysis of frequency, velocity, and semantic accuracy during high-pressure simulations."
                            delay={0.1}
                            color="cyan"
                        />
                        <FeatureCard 
                            icon={FileText}
                            title="Resume Deconstruction"
                            description="ML-driven parsing of candidate vectors against industrial data models to ensure 100% compatibility."
                            delay={0.2}
                            color="purple"
                        />
                        <FeatureCard 
                            icon={Zap}
                            title="Adaptive Challenges"
                            description="Dynamic difficulty scaling based on previous neural outputs. The system grows as you advance."
                            delay={0.3}
                            color="pink"
                        />
                        <FeatureCard 
                            icon={Target}
                            title="Precision Analytics"
                            description="Deep granular telemetry on every vocal inflection and semantic node to map your exact progress."
                            delay={0.4}
                            color="emerald"
                        />
                        <FeatureCard 
                            icon={Users}
                            title="TPO Matrix"
                            description="Collaborative protocols for institutional leads to monitor population-level resonance and placement yields."
                            delay={0.5}
                            color="amber"
                        />
                        <FeatureCard 
                            icon={Shield}
                            title="Security Protocol"
                            description="Encrypted data streams ensuring your neural identity and simulation history remain strictly confidential."
                            delay={0.6}
                            color="indigo"
                        />
                    </div>
                </div>
            </section>

            {/* Protocol Meta Section */}
            <section id="about" className="py-48 relative z-10 px-6">
                <div className="max-w-5xl mx-auto glass-neon rounded-[4rem] p-16 text-center border-cyan-500/20 relative overflow-hidden group">
                    <div className="absolute -top-32 -left-32 w-80 h-80 bg-cyan-600/10 rounded-full blur-[100px] group-hover:bg-cyan-600/20 transition-colors"></div>
                    <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] group-hover:bg-purple-600/20 transition-colors"></div>
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative z-10"
                    >
                        <Shield className="h-20 w-20 text-cyan-400 mx-auto mb-10 glow-cyan bg-cyan-900/30 p-4 rounded-3xl" />
                        <h2 className="text-4xl lg:text-7xl font-black text-white mb-8 tracking-tighter">
                            Ready to Bridge the <span className="neon-text">Gap</span>?
                        </h2>
                        <p className="text-slate-400 mb-12 text-2xl font-light max-w-3xl mx-auto leading-relaxed">
                            Join the elite tier of candidates utilizing neural feedback loops to dominate the interview matrix. 
                            Start your sequence today.
                        </p>
                        <button 
                            onClick={() => navigate('/register')} 
                            className="bg-white text-black font-black px-16 py-6 rounded-[2rem] hover:scale-105 transition-all shadow-2xl hover:shadow-cyan-500/30 uppercase tracking-[0.25em] text-sm"
                        >
                            Register Identity
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Footer Status */}
            <footer className="py-20 border-t border-slate-800/50 px-6 text-center relative z-10">
                <div className="flex items-center justify-center gap-4 text-slate-500 font-black text-xs uppercase tracking-[0.5em]">
                    <Target className="h-4 w-4 animate-pulse text-cyan-400" />
                    System Status: Operational // Neural Matrix: Prime
                </div>
            </footer>
        </div>
    );
};

export default Landing;
