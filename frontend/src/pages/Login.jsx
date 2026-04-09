import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BrainCircuit, Mail, Lock, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { AuthVisualizer } from '../components/3d/AuthVisualizer';
import { InteractiveParticles } from '../components/3d/InteractiveParticles';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ email: 'student123@gmail.com', password: 'Password1234567' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setCredentials({...credentials, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(credentials.email, credentials.password);
            const role = localStorage.getItem('role');
            if (role === 'student') navigate('/student');
            else navigate('/faculty');
        } catch (err) {
            setError(err.response?.data?.detail || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex text-slate-100 bg-[#060608] selection:bg-cyan-500/30 font-sans overflow-hidden relative">
            {/* 3D Background Layer */}
            <div className="fixed inset-0 z-0 opacity-30 pointer-events-none">
                <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <InteractiveParticles count={1000} color="#06b6d4" />
                </Canvas>
            </div>

            {/* Dynamic Mesh Background */}
            <div className="fixed inset-0 bg-mesh opacity-30 mix-blend-screen pointer-events-none z-0"></div>

            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>

            {/* Left Side - Branding */}
            <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden z-10 border-r border-slate-800/50">
                <div className="relative z-10 p-12 text-center text-white max-w-xl">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="glass-neon inline-block w-64 h-64 rounded-[2rem] mb-10 border-cyan-500/30 glow-cyan relative overflow-hidden"
                    >
                        <Canvas camera={{ position: [0, 0, 5] }}>
                            <ambientLight intensity={0.5} />
                            <pointLight position={[10, 10, 10]} />
                            <AuthVisualizer />
                        </Canvas>
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-6xl font-black mb-6 leading-tight tracking-tighter"
                    >
                        Welcome to <span className="neon-text">Matrix</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl text-slate-400 font-light leading-relaxed max-w-md mx-auto"
                    >
                        Authenticate your neural identity to access the global training arrays.
                    </motion.p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-20 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full max-w-md glass-neon p-10 rounded-3xl"
                >
                    <div className="lg:hidden flex justify-center mb-10">
                        <div className="glass-neon p-5 rounded-2xl border-cyan-500/30 glow-cyan">
                            <BrainCircuit className="h-10 w-10 text-cyan-400" />
                        </div>
                    </div>

                    <h2 className="text-3xl font-black text-white mb-2 tracking-tight">Signal <span className="neon-text">Handshake</span></h2>
                    <p className="text-slate-400 text-sm mb-10 font-light tracking-wide">Enter matrix credentials to initialize session.</p>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <AnimatePresence>
                            {error && (
                                <motion.div 
                                    initial={{ opacity: 0, height: 0 }} 
                                    animate={{ opacity: 1, height: 'auto' }} 
                                    exit={{ opacity: 0, height: 0 }}
                                    className="bg-pink-900/30 text-pink-400 text-sm p-4 rounded-xl text-center font-bold tracking-widest uppercase border border-pink-500/30 glow-pink overflow-hidden"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>
                        
                        <div className="space-y-5">
                            <div>
                                <label className="block text-xs font-black text-cyan-400 mb-3 tracking-widest uppercase flex items-center gap-2">
                                    <Mail className="h-4 w-4" /> Identity Node
                                </label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={credentials.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 outline-none transition-all text-white font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black text-purple-400 mb-3 tracking-widest uppercase flex items-center justify-between">
                                    <div className="flex items-center gap-2"><Lock className="h-4 w-4" /> Security Key</div>
                                </label>
                                <input 
                                    type="password" 
                                    name="password"
                                    value={credentials.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all text-white font-medium"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading} 
                            className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none text-white font-black uppercase tracking-widest py-5 px-6 rounded-xl transition-all glow-cyan active:scale-[0.98] mt-8 flex justify-center items-center gap-3"
                        >
                            {loading ? <><Loader2 className="animate-spin h-5 w-5" /> Transmitting...</> : 'Authenticate'}
                        </button>
                    </form>
                    
                    <p className="mt-10 text-center text-slate-500 font-light text-sm">
                        Unregistered entity?{' '}
                        <Link to="/register" className="font-bold text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest ml-1">
                            Establish Link
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};
export default Login;
