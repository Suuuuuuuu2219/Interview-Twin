import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { BrainCircuit, Mail, Lock, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { FloatingGeometry } from '../components/3d/FloatingGeometry';
import { InteractiveParticles } from '../components/3d/InteractiveParticles';

const Register = () => {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/register', { ...formData, role: 'student' });
            await login(formData.email, formData.password);
            navigate('/student');
        } catch (err) {
            setError(err.response?.data?.detail || 'Handshake failed. Protocol mismatch.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex text-slate-100 bg-[#09090b] selection:bg-purple-500/30 font-sans overflow-hidden relative">
            {/* 3D Background Layer */}
            <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
                <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} />
                    <InteractiveParticles count={1500} color="#8b5cf6" />
                </Canvas>
            </div>

            {/* Background Effects */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/30 rounded-full blur-[120px] pointer-events-none mix-blend-screen z-0"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-pink-900/30 rounded-full blur-[120px] pointer-events-none mix-blend-screen z-0"></div>

            {/* Left Side - Branding */}
            <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden z-10 border-r border-slate-800/50">
                <div className="relative z-10 p-12 text-center text-white max-w-xl">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="glass-neon inline-block w-48 h-48 rounded-[2rem] mb-10 border-purple-500/30 glow-purple overflow-hidden"
                    >
                        <Canvas camera={{ position: [0, 0, 5] }}>
                            <ambientLight intensity={0.5} />
                            <pointLight position={[10, 10, 10]} />
                            <FloatingGeometry color="#8b5cf6" />
                        </Canvas>
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-6xl font-black mb-6 leading-tight tracking-tighter"
                    >
                        Initialize <span className="neon-text">Protocol</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-xl text-slate-400 font-light leading-relaxed max-w-md mx-auto"
                    >
                        Register your entity parameters within the core database to begin simulation logic.
                    </motion.p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-20 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full max-w-md glass-neon p-10 rounded-3xl"
                >
                    <div className="lg:hidden flex justify-center mb-10">
                        <div className="glass-neon p-5 rounded-2xl border-purple-500/30 glow-purple">
                            <BrainCircuit className="h-10 w-10 text-purple-400" />
                        </div>
                    </div>

                    <h2 className="text-3xl font-black text-white mb-2 tracking-tight">Create <span className="text-purple-400">Identity</span></h2>
                    <p className="text-slate-400 text-sm mb-10 font-light tracking-wide">Generate security hashes to construct profile.</p>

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
                                <label className="block text-xs font-black text-purple-400 mb-3 tracking-widest uppercase flex items-center gap-2">
                                    <User className="h-4 w-4" /> Designation String
                                </label>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 outline-none transition-all text-white font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black text-cyan-400 mb-3 tracking-widest uppercase flex items-center gap-2">
                                    <Mail className="h-4 w-4" /> Connection Address
                                </label>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 outline-none transition-all text-white font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black text-pink-400 mb-3 tracking-widest uppercase flex items-center gap-2">
                                    <Lock className="h-4 w-4" /> Cryptographic Key
                                </label>
                                <input 
                                    type="password" 
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-4 bg-slate-900/60 border border-slate-700/50 rounded-xl focus:border-pink-500 focus:ring-4 focus:ring-pink-500/10 outline-none transition-all text-white font-medium"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading} 
                            className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none text-white font-black uppercase tracking-widest py-5 px-6 rounded-xl transition-all glow-purple active:scale-[0.98] mt-8 flex justify-center items-center gap-3"
                        >
                            {loading ? <><Loader2 className="animate-spin h-5 w-5" /> Compiling Base...</> : 'Construct Entity'}
                        </button>
                    </form>
                    
                    <p className="mt-10 text-center text-slate-500 font-light text-sm">
                        Existing vector?{' '}
                        <Link to="/login" className="font-bold text-purple-400 hover:text-purple-300 transition-colors uppercase tracking-widest ml-1">
                            Authenticate
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};
export default Register;
