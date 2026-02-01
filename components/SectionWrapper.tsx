"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    id?: string;
}

export default function SectionWrapper({
    children,
    className,
    delay = 0,
    id,
}: SectionWrapperProps) {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay, type: "spring", bounce: 0.3 }}
            className={cn("min-h-screen flex flex-col justify-center py-20", className)}
        >
            {children}
        </motion.section>
    );
}
