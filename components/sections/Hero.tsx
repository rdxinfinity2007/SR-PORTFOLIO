"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "../SectionWrapper";
import { Github, Linkedin, Twitter, Download, ArrowRight } from "lucide-react";
import { TextReveal } from "../TextReveal";

export const Hero = () => {
    return (
        <SectionWrapper className="items-center text-center pt-32 md:pt-40">
            <div className="relative mb-8">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="h-32 w-32 md:h-40 md:w-40 mx-auto rounded-full overflow-hidden border-4 border-white/10 shadow-2xl relative z-10"
                >
                    {/* Placeholder for Profile Photo */}
                    <div className="w-full h-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white">
                        SR
                    </div>
                </motion.div>

                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-0 right-1/2 translate-x-16 md:translate-x-20 translate-y-2 z-20"
                >
                    <span className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Open to Work
                    </span>
                </motion.div>

                {/* Glow Effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 blur-3xl -z-0 rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-3xl mx-auto"
            >
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6">
                        <TextReveal
                            text="Building Intelligence into the Web."
                            className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-indigo-400 via-purple-400 to-indigo-400"
                        />
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-8"
                    >
                        I'm <span className="text-white font-medium">Sharma Rudransh</span>, an AI/ML enthusiast and full-stack developer.
                        I bridge the gap between complex algorithms and intuitive user experiences.
                    </motion.p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
                    <a
                        href="#projects"
                        className="px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-colors flex items-center gap-2"
                    >
                        View Projects <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-3 bg-white/5 border border-white/10 text-white rounded-full font-medium hover:bg-white/10 transition-colors flex items-center gap-2"
                    >
                        Contact Me
                    </a>
                </div>

                {/* Social Proof */}
                <div className="flex items-center justify-center gap-6 pt-8 border-t border-white/5">
                    <SocialIcon href="https://github.com" icon={Github} />
                    <SocialIcon href="https://linkedin.com" icon={Linkedin} />
                    <SocialIcon href="https://twitter.com" icon={Twitter} />
                </div>
            </motion.div>
        </SectionWrapper>
    );
};

const SocialIcon = ({ href, icon: Icon }: { href: string; icon: any }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-zinc-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
    >
        <Icon className="w-6 h-6" />
    </a>
)
