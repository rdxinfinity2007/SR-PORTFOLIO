"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export const Preloader = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [text, setText] = useState("INITIALIZING SYSTEM");
    const [progress, setProgress] = useState(0);
    const [glitch, setGlitch] = useState(false);

    useEffect(() => {
        const texts = [
            "INITIALIZING SYSTEM",
            "LOADING NEURAL NETWORKS",
            "COMPILING ASSETS",
            "ESTABLISHING QUANTUM UPLINK",
            "CALIBRATING VISUALS",
            "SYNCHRONIZING ANIMATIONS",
            "FINALIZING EXPERIENCE",
            "SYSTEM READY"
        ];

        let i = 0;
        let progressInterval: NodeJS.Timeout;

        // Progress bar animation
        progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 1;
            });
        }, 40); // Slower progress (4 seconds total)

        // Text transitions
        const textInterval = setInterval(() => {
            i++;
            if (i < texts.length) {
                setText(texts[i]);
                // Random glitch effect
                if (Math.random() > 0.5) {
                    setGlitch(true);
                    setTimeout(() => setGlitch(false), 100);
                }
            } else {
                clearInterval(textInterval);
                setTimeout(() => {
                    setIsLoading(false);
                }, 1000);
            }
        }, 500);

        return () => {
            clearInterval(textInterval);
            clearInterval(progressInterval);
        };
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    key="preloader"
                    exit={{
                        opacity: 0,
                        scale: 1.1,
                        filter: "blur(20px)",
                        transition: { duration: 1, ease: "easeInOut" }
                    }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white overflow-hidden"
                >
                    {/* Animated grid background */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-0" style={{
                            backgroundImage: 'linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)',
                            backgroundSize: '50px 50px',
                            animation: 'grid-scroll 20s linear infinite'
                        }} />
                    </div>

                    <div className="flex flex-col items-center relative z-10">
                        {/* Logo with glitch */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{
                                scale: 1,
                                opacity: 1,
                                x: glitch ? [-2, 2, -2, 0] : 0,
                            }}
                            transition={{ duration: 0.1 }}
                            className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 flex gap-1"
                        >
                            <span className={glitch ? "text-red-500" : "text-white"}>S</span>
                            <span className={glitch ? "text-blue-500" : "text-white"}>R</span>
                            <motion.span
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="text-indigo-500"
                            >
                                _
                            </motion.span>
                        </motion.div>

                        {/* Progress bar */}
                        <div className="w-72 md:w-96 mb-8">
                            <div className="h-2 bg-gray-900 rounded-full overflow-hidden border border-indigo-500/30">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative"
                                    style={{ width: `${progress}%` }}
                                    transition={{ duration: 0.1 }}
                                >
                                    <div className="absolute inset-0 bg-white/30 animate-pulse" />
                                </motion.div>
                            </div>
                            <div className="flex justify-between mt-2 text-xs font-mono text-indigo-400">
                                <span>{progress}%</span>
                                <span>LOADING...</span>
                            </div>
                        </div>

                        {/* Status text */}
                        <motion.div
                            key={text}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                x: glitch ? [2, -2, 0] : 0,
                            }}
                            className="h-8 flex items-center"
                        >
                            <p className="text-sm font-mono text-zinc-400 tracking-widest">
                                {glitch ? text.split('').map((char, i) => (
                                    <span key={i} className={Math.random() > 0.7 ? "text-red-500" : ""}>
                                        {char}
                                    </span>
                                )) : text}
                            </p>
                        </motion.div>

                        {/* Scanning line effect */}
                        <motion.div
                            animate={{ y: [0, 100, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"
                        />
                    </div>

                    <style jsx>{`
                        @keyframes grid-scroll {
                            0% { transform: translateY(0); }
                            100% { transform: translateY(50px); }
                        }
                    `}</style>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
