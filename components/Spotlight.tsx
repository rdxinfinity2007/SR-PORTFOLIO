"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const Spotlight = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 200 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener("mousemove", moveCursor);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Main RGB Spotlight */}
            <motion.div
                className="pointer-events-none fixed inset-0 z-30 transition duration-300"
                style={{
                    background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(99, 102, 241, 0.15), transparent 40%)`,
                }}
            />

            {/* Cursor Follower - RGB Ring */}
            <motion.div
                className="pointer-events-none fixed z-50 h-8 w-8 rounded-full"
                style={{
                    left: cursorXSpring,
                    top: cursorYSpring,
                    x: "-50%",
                    y: "-50%",
                }}
            >
                <div className="h-full w-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-50 blur-sm" />
            </motion.div>

            {/* Update CSS Variables for gradient positioning */}
            <motion.div
                className="pointer-events-none fixed inset-0"
                style={{
                    // @ts-ignore
                    "--mouse-x": cursorXSpring,
                    "--mouse-y": cursorYSpring,
                }}
            />
        </>
    );
};
