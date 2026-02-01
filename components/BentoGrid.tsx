"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const BentoGrid = ({
    className,
    children,
}: {
    className?: string;
    children?: ReactNode;
}) => {
    return (
        <div
            className={cn(
                "grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto auto-rows-min",
                className
            )}
        >
            {children}
        </div>
    );
};

export const BentoCard = ({
    className,
    children,
}: {
    className?: string;
    children?: ReactNode;
}) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        x.set(clientX - left - width / 2);
        y.set(clientY - top - height / 2);
    }

    function onMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const rotateX = useTransform(mouseY, [-200, 200], [5, -5]);
    const rotateY = useTransform(mouseX, [-200, 200], [-5, 5]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
                perspective: 1000,
            }}
            className={cn(
                "row-span-1 rounded-xl group/bento transition duration-200",
                className
            )}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className={cn(
                    "h-full w-full rounded-xl shadow-xl relative overflow-hidden",
                    "bg-black/40 backdrop-blur-md",
                )}
            >
                {/* RGB Gradient Border */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover/bento:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-[1px] rounded-xl bg-black/40 backdrop-blur-md z-10" />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse" />
                </div>

                {/* Content */}
                <div className={cn(
                    "relative z-20 h-full w-full rounded-xl",
                    "border border-white/10",
                    "hover:border-white/20 hover:bg-white/5 hover:shadow-2xl hover:shadow-indigo-500/10",
                    "flex flex-col space-y-4"
                )}>
                    <div className="h-full w-full" style={{ transform: "translateZ(20px)" }}>
                        {children}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};
