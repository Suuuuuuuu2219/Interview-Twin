import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Mic, BarChart3, ChevronRight, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Student Subcomponents
import StudentOverview from './StudentOverview';
import ResumeAnalyzer from './ResumeAnalyzer';
import InterviewPractice from './InterviewPractice';
import ResultsHistory from './ResultsHistory';

const SidebarLink = ({ to, icon: Icon, children, active }) => (
    <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
        <Link 
            to={to} 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 relative group overflow-hidden ${active ? 'bg-cyan-900/30 text-cyan-400 font-bold shadow-sm border border-cyan-500/50 glow-cyan' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white border border-transparent'}`}
        >
            {active && (
                <motion.div layoutId="activeTab" className="absolute left-0 w-1.5 h-full bg-cyan-500 rounded-r-full glow-cyan" />
            )}
            <Icon className={`h-5 w-5 transition-colors relative z-10 ${active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-500'}`} />
            <span className="flex-1 text-sm tracking-wide relative z-10">{children}</span>
            {!active && <ChevronRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-slate-500 z-10 relative" />}
        </Link>
    </motion.div>
);

const StudentDashboard = () => {
    const location = useLocation();
    
    return (
        <div className="flex h-[calc(100vh-5rem)] bg-[#09090b] font-sans mt-20 overflow-hidden text-slate-100">
            {/* Sidebar */}
            <div className="w-72 glass-neon rounded-r-3xl p-5 flex flex-col gap-2 z-20 shadow-[10px_0_30px_rgba(0,0,0,0.5)] relative border-y-0 border-l-0">
                <div className="mb-6 px-4 py-2 border-b border-slate-800 pb-4 flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-purple-500" />
                    <h2 className="text-xs font-black text-purple-400 uppercase tracking-widest">Neural Interface</h2>
                </div>
                
                <SidebarLink to="/student" icon={LayoutDashboard} active={location.pathname === '/student'}>
                    Core Telemetry
                </SidebarLink>
                <SidebarLink to="/student/resume" icon={FileText} active={location.pathname === '/student/resume'}>
                    Vector Resume Scan
                </SidebarLink>
                <SidebarLink to="/student/practice" icon={Mic} active={location.pathname === '/student/practice'}>
                    Adaptive Copilot
                </SidebarLink>
                <SidebarLink to="/student/results" icon={BarChart3} active={location.pathname === '/student/results'}>
                    Epoch History Archive
                </SidebarLink>

                <div className="mt-auto pt-4 border-t border-slate-800">
                    <div className="px-4 py-3 bg-gradient-to-r from-slate-900 to-purple-900/40 rounded-xl border border-purple-500/30 flex items-center gap-3 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors"></div>
                        <div className="h-10 w-10 rounded-full bg-slate-950 flex items-center justify-center text-purple-400 font-bold border border-purple-500/50 glow-purple relative z-10">
                            ID
                        </div>
                        <div className="relative z-10">
                            <p className="text-sm font-black text-white">Subject Identity</p>
                            <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Authenticated</p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Content Area */}
            <div className="flex-1 overflow-auto relative z-10">
                {/* Decorative header background blur */}
                <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-cyan-900/20 to-transparent pointer-events-none opacity-50 blur-3xl" />
                
                <div className="p-10 max-w-7xl mx-auto relative z-10 min-h-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 20 }}
                        >
                            <Routes>
                                <Route path="/" element={<StudentOverview />} />
                                <Route path="/resume" element={<ResumeAnalyzer />} />
                                <Route path="/practice" element={<InterviewPractice />} />
                                <Route path="/results" element={<ResultsHistory />} />
                            </Routes>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
