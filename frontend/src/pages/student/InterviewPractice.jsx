import React, { useState, useRef } from 'react';
import api from '../../api/axios';
import { Mic, Square, Play, UploadCloud, AlertCircle, CheckCircle2, Bot, Loader2, RefreshCcw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { WaveformSphere } from '../../components/3d/WaveformSphere';

const InterviewPractice = () => {
    // Generative AI Setup State
    const [domain, setDomain] = useState('');
    const [setupComplete, setSetupComplete] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    // Adaptive Generative State
    const [currentQuestion, setCurrentQuestion] = useState("");
    const [currentDifficulty, setCurrentDifficulty] = useState("easy");
    const [sessionRounds, setSessionRounds] = useState(1);

    // Interview State
    const [recording, setRecording] = useState(false);
    const [audioBlob, setAudioBlob] = useState(null);
    const [audioURL, setAudioURL] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [timer, setTimer] = useState(0);

    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);
    const timerRef = useRef(null);

    // Initial Generator Simulation
    const generateInterview = async () => {
        setIsGenerating(true);
        setError('');
        try {
            const formData = new FormData();
            formData.append('domain', domain);
            
            const res = await api.post('/initialize-session', formData);
            
            // Domain Expert found or defaults to behavioral if unknown
            setCurrentQuestion(res.data.question);
            setCurrentDifficulty(res.data.difficulty);
            setSessionRounds(1);
            setSetupComplete(true);
        } catch (err) {
            console.error("Session Init Failed", err);
            setError("Neural Matrix failed to initialize. Please verify AI Engine status.");
        } finally {
            setIsGenerating(false);
        }
    };

    const nextQuestion = () => {
        if (result?.adaptive?.next_question) {
            setCurrentQuestion(result.adaptive.next_question);
            setCurrentDifficulty(result.adaptive.difficulty);
        } else {
            setCurrentQuestion("Could you elaborate more on your previous experience?");
        }
        setSessionRounds((prev) => prev + 1);
        setResult(null);
        setAudioURL('');
        setAudioBlob(null);
        setError('');
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            audioChunksRef.current = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                setAudioBlob(blob);
                setAudioURL(URL.createObjectURL(blob));
            };

            mediaRecorder.start();
            setRecording(true);
            setResult(null);
            setError('');
            
            setTimer(0);
            timerRef.current = setInterval(() => {
                setTimer((prev) => prev + 1);
            }, 1000);

        } catch (err) {
            setError('Microphone access denied. Please allow permissions in your browser URL bar.');
            console.error(err);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && recording) {
            mediaRecorderRef.current.stop();
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
            setRecording(false);
            clearInterval(timerRef.current);
        }
    };

    const submitAudio = async () => {
        if (!audioBlob) return;
        setAnalyzing(true);
        setError('');

        const formData = new FormData();
        formData.append('file', new File([audioBlob], 'interview_audio.webm', { type: 'audio/webm' }));
        formData.append('role', domain);
        formData.append('expected_answer', domain);
        formData.append('current_question', currentQuestion);
        formData.append('difficulty', currentDifficulty);

        try {
            const res = await api.post('/analyze', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setResult(res.data.result);
        } catch (err) {
            setError(err.response?.data?.detail || 'The AI Engine failed to analyze this audio recording.');
        } finally {
            setAnalyzing(false);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        const secs = (seconds % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };
    
    const getDifficultyColor = (diff) => {
        if (diff === 'easy') return 'bg-cyan-900/40 text-cyan-400 border-cyan-500/50 glow-cyan';
        if (diff === 'medium') return 'bg-purple-900/40 text-purple-400 border-purple-500/50 glow-purple';
        if (diff === 'hard') return 'bg-pink-900/40 text-pink-400 border-pink-500/50 glow-pink';
        return 'glass-neon text-white';
    };

    // Screen 1: Domain Prompter
    if (!setupComplete) {
        return (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto mt-12 glass-neon px-10 py-12 rounded-3xl text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-purple-900/20 pointer-events-none"></div>
                <div className="w-24 h-24 bg-slate-900/80 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.4)] relative z-10">
                    <Bot className="h-12 w-12 text-cyan-400 pulse-border rounded-full" />
                </div>
                <h1 className="text-4xl font-black text-white mb-4 tracking-tight"><span className="neon-text">Adaptive Matrix</span> Access</h1>
                <p className="text-slate-400 mb-10 leading-relaxed px-4 font-light relative z-10">
                    Identify your specialized domain sequence. The core neural algorithm will continuously adapt and restructure physics based on semantic resonance.
                </p>
                
                <input 
                    type="text" 
                    value={domain} 
                    onChange={(e) => setDomain(e.target.value)} 
                    placeholder="e.g. Senior Architecture Engineer"
                    className="w-full mb-8 p-5 bg-slate-950/50 border-2 border-slate-700/50 rounded-xl focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 outline-none transition-all text-cyan-50 font-medium text-lg placeholder:text-slate-600 text-center relative z-10 shadow-inner" 
                    onKeyDown={(e) => e.key === 'Enter' && domain && !isGenerating && generateInterview()}
                />
                
                <button 
                    onClick={generateInterview} 
                    disabled={!domain || isGenerating}
                    className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-5 rounded-xl transition-all flex justify-center items-center gap-3 glow-cyan active:scale-[0.98] relative z-10"
                >
                    {isGenerating ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
                            <Loader2 className="animate-spin h-6 w-6" /> 
                            <span>Compiling Neural Pathways...</span>
                        </motion.div>
                    ) : 'Initialize 3D Copilot'}
                </button>
            </motion.div>
        );
    }

    // Screen 2: Active Practice Session
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto pb-12">
            
            {/* Context Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Active <span className="neon-text">Neural Session</span></h1>
                    <p className="text-slate-400 flex items-center gap-2 font-light">
                        Targeting Matrix: <span className="px-3 py-1 bg-cyan-900/30 text-cyan-400 font-bold rounded-full text-xs uppercase tracking-wider border border-cyan-800/50">{domain}</span>
                    </p>
                </div>
                <button onClick={() => setSetupComplete(false)} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors glass-neon px-5 py-2.5 rounded-full hover:border-cyan-500/50">
                    <RefreshCcw className="h-4 w-4" /> Reset Sequence
                </button>
            </div>

            {/* Interactive 3D Sphere Display Panel */}
            <div className="glass-neon p-8 rounded-3xl mb-8 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
                {/* 3D Waveform Canvas Background */}
                <div className="absolute inset-0 z-0">
                    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                        <WaveformSphere active={recording || analyzing} />
                    </Canvas>
                </div>

                <div className="relative z-10 w-full flex justify-between items-center mb-10">
                    <div className="flex items-center gap-4">
                        <span className="glass-neon text-white px-5 py-2 rounded-full text-sm font-black tracking-widest uppercase border-slate-600">
                            Sequence {sessionRounds}
                        </span>
                        <span className={`px-5 py-2 rounded-full text-xs font-black tracking-widest uppercase border ${getDifficultyColor(currentDifficulty)}`}>
                            {currentDifficulty} Core
                        </span>
                    </div>
                    <button onClick={nextQuestion} disabled={recording || analyzing} className="text-slate-300 hover:text-cyan-400 disabled:opacity-30 font-bold transition-colors uppercase tracking-widest text-xs">
                        Force Override ➔
                    </button>
                </div>
                
                {/* Floating Question UI */}
                <motion.div 
                    initial={{ scale: 0.95 }} animate={{ scale: 1 }}
                    className="relative z-10 w-full max-w-3xl glass-neon border-l-4 border-l-cyan-500 rounded-r-2xl p-10 mb-10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] bg-slate-900/80 backdrop-blur-2xl"
                >
                    <p className="text-center italic text-white text-2xl font-medium leading-relaxed drop-shadow-md">
                        "{currentQuestion}"
                    </p>
                </motion.div>

                {/* Controls Layer */}
                <div className="flex flex-col items-center justify-center space-y-8 relative z-10 w-full">
                    <div className={`text-5xl font-mono font-black tracking-widest tabular-nums pb-2 drop-shadow-lg ${recording ? 'text-pink-500' : 'text-cyan-400'}`}>
                        {formatTime(timer)}
                    </div>
                    
                    <div className="flex gap-4">
                        {!recording ? (
                            <button 
                                onClick={startRecording}
                                className="flex items-center gap-3 bg-slate-900 text-cyan-400 hover:bg-cyan-950 active:scale-95 px-10 py-5 rounded-full font-black tracking-widest uppercase transition-all border-2 border-cyan-500/50 glow-cyan"
                            >
                                <Mic className="h-6 w-6" /> Open Channel
                            </button>
                        ) : (
                            <button 
                                onClick={stopRecording}
                                className="flex items-center gap-3 bg-pink-600 text-white hover:bg-pink-500 active:scale-95 px-10 py-5 rounded-full font-black tracking-widest uppercase transition-all glow-pink border border-pink-400 shadow-[0_0_40px_rgba(236,72,153,0.8)]"
                            >
                                <Square className="h-5 w-5 fill-current" /> Terminate Link
                            </button>
                        )}
                    </div>

                    <AnimatePresence>
                        {audioURL && !recording && (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md mt-6 flex flex-col space-y-6 items-center">
                                {/* Custom audio player styling */}
                                <audio src={audioURL} controls className="w-full rounded-full opacity-80 contrast-125" />
                                
                                <button 
                                    onClick={submitAudio} 
                                    disabled={analyzing}
                                    className="group relative overflow-hidden flex items-center justify-center gap-3 w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-black tracking-widest uppercase py-5 px-8 rounded-2xl transition-all glow-purple disabled:opacity-50 active:scale-[0.98]"
                                >
                                    {analyzing ? (
                                        <><Loader2 className="animate-spin h-6 w-6" /> Processing Matrices...</>
                                    ) : (
                                        <><UploadCloud className="h-6 w-6 group-hover:-translate-y-1 transition-transform" /> Transmit to Nexus</>
                                    )}
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    
                    {error && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-md mt-4 p-4 bg-pink-900/30 border border-pink-500/50 text-pink-200 rounded-xl flex items-center gap-3 text-sm font-medium backdrop-blur-md">
                            <AlertCircle className="h-5 w-5 shrink-0 text-pink-500" />
                            {error}
                        </motion.div>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {result && (
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass-neon p-12 rounded-3xl relative overflow-hidden">
                        {/* Adaptive AI Copilot Feedback Banner */}
                        {result.adaptive && (
                            <div className="bg-gradient-to-r from-slate-900 to-purple-900/40 border border-purple-500/30 rounded-2xl p-8 mb-10 relative overflow-hidden glow-purple">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
                                <h4 className="flex items-center gap-3 text-purple-400 font-black mb-3 uppercase tracking-widest text-sm relative z-10">
                                    <Sparkles className="h-6 w-6" /> Copilot Directive Assessment
                                </h4>
                                <p className="text-purple-50 font-medium text-lg leading-relaxed relative z-10 drop-shadow-md">
                                    {result.adaptive.feedback}
                                </p>
                            </div>
                        )}

                        <div className="flex justify-between items-end mb-10 pb-10 border-b border-slate-700/50">
                            <div>
                                <h3 className="text-3xl font-black text-white mb-2">Semantic Evaluation Output</h3>
                                <p className="text-slate-400 font-light">Algorithmic resonance with expected technical heuristics.</p>
                            </div>
                            <div className="text-right flex flex-col items-end">
                                <div className="text-xs uppercase tracking-widest font-black text-cyan-400 mb-2 glass-neon px-4 py-1.5 rounded-full border-cyan-900/50">Resonance Level</div>
                                <div className={`text-7xl font-black tabular-nums tracking-tighter ${result.score >= 50 ? 'neon-text' : 'text-pink-500 glow-pink drop-shadow-lg'}`}>
                                    {result.score}<span className="text-3xl text-slate-500 font-medium ml-1">/100</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            <div className="glass-neon p-6 rounded-2xl text-center">
                                <p className="text-slate-400 text-xs uppercase font-black tracking-widest mb-3">Confidence Ratio</p>
                                <p className="text-4xl font-black text-white">{result.confidence}%</p>
                            </div>
                            <div className="glass-neon p-6 rounded-2xl text-center">
                                <p className="text-slate-400 text-xs uppercase font-black tracking-widest mb-3">Velocity Matrix</p>
                                <p className="text-4xl font-black text-white">{result.wpm} <span className="text-lg text-slate-500 font-medium">WPM</span></p>
                            </div>
                            <div className="glass-neon p-6 rounded-2xl text-center">
                                <p className="text-slate-400 text-xs uppercase font-black tracking-widest mb-3">Vocal Fillers</p>
                                <p className={`text-4xl font-black ${result.filler_count > 5 ? 'text-pink-500' : 'text-cyan-400'}`}>
                                    {result.filler_count}
                                </p>
                            </div>
                            <div className={`p-6 rounded-2xl text-center border backdrop-blur-xl ${result.risk_flag === 'Yes' ? 'bg-pink-900/20 border-pink-500/50 glow-pink' : 'bg-cyan-900/20 border-cyan-500/50 glow-cyan'}`}>
                                <p className={`text-xs uppercase font-black tracking-widest mb-3 ${result.risk_flag === 'Yes' ? 'text-pink-400' : 'text-cyan-400'}`}>System Flags</p>
                                <p className={`text-4xl font-black ${result.risk_flag === 'Yes' ? 'text-pink-400' : 'text-cyan-400'}`}>
                                    {result.risk_flag === 'Yes' ? 'DETECTED' : 'CLEAR'}
                                </p>
                            </div>
                        </div>
                        
                        <div>
                            <h4 className="text-xs font-black text-slate-400 mb-4 uppercase tracking-widest flex items-center gap-2">
                                <Mic className="h-4 w-4" /> Extracted Vocal Transcript
                            </h4>
                            <div className="bg-slate-950/80 p-8 rounded-2xl text-slate-300 italic border border-slate-800 leading-relaxed font-light shadow-inner">
                                {result.transcription ? `"${result.transcription}"` : "Matrix failed to extract clear speech vectors."}
                            </div>
                        </div>
                        
                        <div className="mt-12 pt-10 border-t border-slate-800 flex justify-center">
                            <button onClick={nextQuestion} className="bg-slate-100 hover:bg-white text-slate-900 px-10 py-5 rounded-full font-black tracking-widest uppercase transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] active:scale-95 flex items-center gap-3 group">
                                {result.adaptive ? `Adapt to ${result.adaptive.difficulty} Category` : 'Advance Sequence'}
                                <motion.span className="inline-block" animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>➔</motion.span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default InterviewPractice;
