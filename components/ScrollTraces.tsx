"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

export const ScrollTraces = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const pathLength = useSpring(scrollYProgress, {
        stiffness: 400,
        damping: 90,
    });

    return (
        <div ref={ref} className="fixed inset-0 pointer-events-none z-0">
            <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute top-0 left-0 w-full h-full opacity-30"
                preserveAspectRatio="none"
            >
                {/* Left Trace */}
                <motion.path
                    d="M 10 0 V 20 L 20 30 V 60 L 10 70 V 100"
                    stroke="url(#gradient-left)"
                    strokeWidth="0.2"
                    style={{ pathLength }}
                />
                {/* Right Trace */}
                <motion.path
                    d="M 90 0 V 20 L 80 30 V 60 L 90 70 V 100"
                    stroke="url(#gradient-right)"
                    strokeWidth="0.2"
                    style={{ pathLength }}
                />

                {/* Center Cross Trace */}
                <motion.path
                    d="M 50 0 V 100"
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeDasharray="1 1"
                    strokeWidth="0.1"
                    style={{ pathLength }}
                    opacity={0.5}
                />

                <defs>
                    <linearGradient id="gradient-left" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                    <linearGradient id="gradient-right" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
};
