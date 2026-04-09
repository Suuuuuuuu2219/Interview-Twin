import React, { useState } from 'react';
import api from '../../api/axios';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Bot, Loader2, Target, Zap, LayoutDashboard, Database, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { ScannerCube } from '../../components/3d/ScannerCube';

const ResumeAnalyzer = () => {
    const [file, setFile] = useState(null);
    const [targetRole, setTargetRole] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [missingSkills, setMissingSkills] = useState([]);
    const [analyzing, setAnalyzing] = useState(false);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const computeActionableFeedback = (detectedSkillsRaw, role) => {
        const detectedSkills = detectedSkillsRaw ? detectedSkillsRaw.split(',').map(s => s.trim()) : [];
        const roleLower = role.toLowerCase();
        let expected = [];
        
        if (roleLower.includes('front') || roleLower.includes('react') || roleLower.includes('ui')) {
            expected = ['React', 'JavaScript', 'TypeScript', 'CSS/Tailwind', 'Responsive Design', 'State Management', 'Web Performance'];
        } else if (roleLower.includes('back') || roleLower.includes('node') || roleLower.includes('python')) {
            expected = ['Node.js', 'Python/Java', 'SQL/NoSQL', 'RESTful APIs', 'Database Design', 'System Architecture', 'Docker/Containers'];
        } else if (roleLower.includes('data') || roleLower.includes('machine') || roleLower.includes('ai')) {
            expected = ['Python', 'SQL', 'Machine Learning', 'Data Visualization', 'Pandas/NumPy', 'Statistics', 'ETL Pipelines'];
        } else if (roleLower.includes('devops') || roleLower.includes('cloud')) {
            expected = ['AWS/Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform/IaC', 'Linux', 'Monitoring'];
        } else if (roleLower.includes('manage') || roleLower.includes('product') || roleLower.includes('scrum')) {
            expected = ['Agile/Scrum', 'Roadmap Planning', 'Stakeholder Management', 'Jira/Asana', 'Data-Driven Decisions', 'Cross-functional Leadership'];
        } else {
            expected = ['Problem Solving', 'Project Management', 'Cross-functional Collaboration', 'Verbal Communication', 'Analytical Thinking'];
        }
        
        const detectedLower = detectedSkills.map(s => s.toLowerCase());
        const missing = expected.filter(es => !detectedLower.some(ds => ds.includes(es.toLowerCase()) || es.toLowerCase().includes(ds)));
        return missing;
    };

    const handleUpload = async () => {
        if (!file || !targetRole) {
            setError('Please provide both your resume and the target role.');
            return;
        }
        
        setLoading(true);
        setAnalyzing(true);
        setError('');
        setResult(null);
        
        const formData = new FormData();
        formData.append('resume', file);
        formData.append('role', targetRole);
        
        try {
            const res = await api.post('/analyze-resume', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const data = res.data;
            setResult(data);
            setMissingSkills(computeActionableFeedback(data.skills, targetRole));
        } catch (err) {
            setError(err.response?.data?.detail || 'The Generative AI Agent failed to parse the document.');
        } finally {
            setLoading(false);
            setAnalyzing(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto pb-20 relative">
            {/* Dynamic Mesh Background */}
            <div className="fixed inset-0 bg-mesh opacity-20 pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row gap-12 relative z-10">
                {/* Left Side: Upload & 3D Scanning Visualizer */}
                <div className="lg:w-1/2 space-y-8">
                    <div className="glass-neon p-12 rounded-[3.5rem] border-cyan-500/20 shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 to-transparent opacity-50"></div>
                        
                        <div className="relative z-10 text-center">
                            <div className="w-64 h-64 mx-auto mb-10 glass-neon rounded-full border-cyan-500/30 glow-cyan relative overflow-hidden">
                                <Canvas camera={{ position: [0, 0, 5] }}>
                                    <ambientLight intensity={0.5} />
                                    <pointLight position={[10, 10, 10]} />
                                    <ScannerCube />
                                </Canvas>
                                {analyzing && (
                                    <motion.div 
                                        initial={{ top: '0%' }}
                                        animate={{ top: '100%' }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                        className="absolute left-0 w-full h-1 bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.8)] z-20"
                                    />
                                )}
                            </div>
                            
                            <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">
                                Vector <span className="neon-text">Deconstruction</span>
                            </h2>
                            <p className="text-slate-400 mb-10 font-light leading-relaxed">
                                Upload your PDF identity document for semantic mapping and node compatibility analysis.
                            </p>
                        </div>
                        
                        <div className="mb-6 relative z-10">
                            <label className="block text-sm font-black text-cyan-400 mb-3 flex items-center gap-2 tracking-widest uppercase">
                                <Target className="h-4 w-4" /> Target Dimension
                            </label>
                            <input 
                                type="text"
                                value={targetRole}
                                onChange={(e) => setTargetRole(e.target.value)}
                                placeholder="e.g. Senior Frontend Developer"
                                className="w-full p-4 bg-slate-950/60 border border-slate-700/50 rounded-xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/10 outline-none transition-all placeholder:text-slate-600 font-bold text-white shadow-inner"
                            />
                        </div>

                        <div className="mb-8 relative z-10">
                            <label className="block text-sm font-black text-cyan-400 mb-3 flex items-center gap-2 tracking-widest uppercase">
                                <FileText className="h-4 w-4" /> Document Ingestion
                            </label>
                            <div 
                                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer group ${file ? 'border-purple-500 bg-purple-900/20 glow-purple' : 'border-slate-700 hover:border-cyan-500/50 hover:bg-slate-800/50'}`}
                                onClick={() => document.getElementById('resume-upload').click()}
                            >
                                <input 
                                    type="file" 
                                    id="resume-upload" 
                                    className="hidden" 
                                    accept=".pdf" 
                                    onChange={handleFileChange} 
                                />
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all ${file ? 'bg-purple-600 shadow-[0_0_20px_rgba(168,85,247,0.5)]' : 'bg-slate-800 group-hover:bg-cyan-900/40 group-hover:scale-110'}`}>
                                    {file ? <CheckCircle2 className="h-8 w-8 text-white" /> : <UploadCloud className="h-8 w-8 text-slate-400 group-hover:text-cyan-400" />}
                                </div>
                                <h3 className={`text-lg font-black mb-1 ${file ? 'text-purple-300' : 'text-slate-300'}`}>
                                    {file ? 'File Mounted' : 'Upload Data Core'}
                                </h3>
                                <p className="text-sm font-light text-slate-500 px-4">
                                    {file ? <span className="text-white font-medium">{file.name}</span> : 'Click to bind or drag your vector file here.'}
                                </p>
                            </div>
                        </div>
                        
                        <button 
                            onClick={handleUpload}
                            disabled={!file || !targetRole || loading}
                            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black uppercase tracking-widest py-5 px-6 rounded-xl transition-all glow-cyan disabled:bg-slate-800 disabled:text-slate-600 disabled:shadow-none active:scale-[0.98] flex items-center justify-center gap-3 relative z-10"
                        >
                            {loading ? (
                                <><Loader2 className="animate-spin h-5 w-5" /> Parsing Vectors...</>
                            ) : (
                                <><Bot className="h-5 w-5" /> Execute Analysis</>
                            )}
                        </button>
                        
                        {error && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5 p-4 bg-pink-900/30 border border-pink-500/50 text-pink-300 rounded-xl flex items-center gap-3 text-sm font-bold tracking-wide relative z-10">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                {error}
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Right Column: Generative AI Results */}
                <div className="lg:w-1/2">
                    {!result && !loading && (
                        <div className="h-full glass-neon border-dashed rounded-[3.5rem] flex flex-col items-center justify-center p-12 text-center opacity-80 min-h-[500px]">
                            <LayoutDashboard className="h-20 w-20 text-slate-700 mb-6" />
                            <h3 className="text-2xl font-black text-slate-300 mb-2">Awaiting Data Core</h3>
                            <p className="text-slate-500 max-w-md font-light">Supply your parameters and document body to instantly initiate deep neural parsing heuristics.</p>
                        </div>
                    )}

                    {loading && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full glass-neon rounded-[3.5rem] flex flex-col items-center justify-center p-12 text-center relative overflow-hidden min-h-[500px]">
                            <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 to-transparent pointer-events-none"></div>
                            <Loader2 className="h-20 w-20 text-cyan-500 animate-spin mb-8 relative z-10" />
                            <h3 className="text-2xl font-black text-white mb-2 relative z-10">AI Agent Parsing Context</h3>
                            <p className="text-cyan-200/60 max-w-sm relative z-10 font-light">Cross-referencing dimensional arrays against '{targetRole}' expectation matrices...</p>
                        </motion.div>
                    )}

                    {result && !loading && (
                        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-neon p-8 sm:p-12 rounded-[3.5rem] overflow-hidden relative min-h-[500px]">
                            {/* Score Header */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-slate-700/50 mb-10">
                                <div>
                                    <div className="flex items-center gap-2 text-cyan-400 mb-3">
                                        <Zap className="h-5 w-5 fill-current" />
                                        <span className="font-black text-sm tracking-widest uppercase">Execution Complete</span>
                                    </div>
                                    <h2 className="text-3xl font-black text-white">Heuristic Match</h2>
                                    <p className="text-slate-400 font-light">Mapped strictly against standard '{targetRole}' logical nodes.</p>
                                </div>
                                <div className="text-right">
                                    <div className={`text-7xl md:text-8xl font-black tabular-nums tracking-tighter drop-shadow-lg ${result.score >= 70 ? 'text-cyan-400 glow-cyan' : result.score >= 40 ? 'text-purple-400' : 'text-pink-500 glow-pink'}`}>
                                        {result.score}<span className="text-3xl text-slate-600 font-medium">/100</span>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Detected Skills */}
                            <div className="mb-12 border-l-4 border-cyan-500 pl-6">
                                <h4 className="text-sm font-black text-slate-400 mb-5 uppercase tracking-widest flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-cyan-400" /> Discovered Structural Assets
                                </h4>
                                <div className="flex flex-wrap gap-2.5">
                                    {result.skills && result.skills.trim() !== "" ? result.skills.split(',').map((skill, i) => (
                                        <span key={i} className="bg-cyan-900/30 text-cyan-300 px-4 py-2 rounded-xl text-sm font-bold border border-cyan-500/30 hover:bg-cyan-800/50 transition-colors shadow-inner cursor-default">
                                            {skill.trim()}
                                        </span>
                                    )) : <span className="text-slate-500 italic font-light">The AI lacked permission to extract core technical vectors. Source PDF requires OCR parameters.</span>}
                                </div>
                            </div>

                            {/* Generative Feedback / Missing Skills */}
                            <div className="border-l-4 border-pink-500 pl-6">
                                <h4 className="text-sm font-black text-slate-400 mb-5 uppercase tracking-widest flex items-center gap-2">
                                    <AlertCircle className="h-5 w-5 text-pink-400" /> Neural Optimization Directives
                                </h4>
                                <div className="bg-slate-900/60 p-8 rounded-2xl border border-slate-700 shadow-inner">
                                    <p className="text-slate-300 mb-6 leading-relaxed font-light text-lg">
                                        To achieve superior placement within <strong className="text-white font-bold">{targetRole}</strong> arrays, our generative agent mandates the explicit inclusion of these terminal keywords:
                                    </p>
                                    
                                    {missingSkills.length > 0 ? (
                                        <div className="flex flex-wrap gap-3">
                                            {missingSkills.map((skill, i) => (
                                                <span key={i} className="bg-pink-900/30 text-pink-300 px-4 py-2 rounded-xl text-sm font-bold border border-pink-500/30 shadow-inner hover:bg-pink-800/50 transition-colors cursor-default">
                                                    + {skill}
                                                </span>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-cyan-400 font-black bg-cyan-900/20 p-5 rounded-xl flex items-center gap-3 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                                            <CheckCircle2 className="h-6 w-6" /> Your structural data effectively encapsulates all required nodes for this dimension!
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ResumeAnalyzer;
