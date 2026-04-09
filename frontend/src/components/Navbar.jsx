import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Menu, X, Rocket, ShieldCheck, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto">
                <div className="glass-neon px-6 py-3 rounded-2xl flex items-center justify-between border-slate-700/50">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="p-2 grow-cyan rounded-xl bg-cyan-600/20 border border-cyan-500/50 group-hover:scale-110 transition-transform">
                            <BrainCircuit className="h-6 w-6 text-cyan-400" />
                        </div>
                        <span className="text-xl font-black text-white tracking-tighter">Interview<span className="neon-text">Twin</span></span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/" className="text-sm font-bold text-slate-400 hover:text-cyan-400 transition-colors uppercase tracking-widest">Home</Link>
                        <a href="#features" className="text-sm font-bold text-slate-400 hover:text-cyan-400 transition-colors uppercase tracking-widest">Heuristics</a>
                        <a href="#about" className="text-sm font-bold text-slate-400 hover:text-cyan-400 transition-colors uppercase tracking-widest">Protocol</a>
                        
                        {token ? (
                            <button 
                                onClick={() => navigate(role === 'student' ? '/student' : '/faculty')}
                                className="bg-cyan-600 hover:bg-cyan-500 text-white font-black px-6 py-2.5 rounded-xl transition-all glow-cyan uppercase tracking-widest text-xs"
                            >
                                Dashboard
                            </button>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-sm font-bold text-white hover:text-cyan-400 transition-colors">Sign In</Link>
                                <Link 
                                    to="/register" 
                                    className="bg-purple-600 hover:bg-purple-500 text-white font-black px-6 py-2.5 rounded-xl transition-all glow-purple uppercase tracking-widest text-xs"
                                >
                                    Initialize
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-300">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-24 left-6 right-6 glass-neon p-6 rounded-3xl z-50 border-cyan-500/30"
                    >
                        <div className="flex flex-col gap-6">
                            <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">Home</Link>
                            <Link to="/login" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">Sign In</Link>
                            <Link 
                                to="/register" 
                                onClick={() => setIsOpen(false)}
                                className="bg-cyan-600 text-white font-black p-4 rounded-xl text-center glow-cyan"
                            >
                                Get Started
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
