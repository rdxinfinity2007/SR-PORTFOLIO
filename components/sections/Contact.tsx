"use client";

import { BentoCard, BentoGrid } from "../BentoGrid";
import SectionWrapper from "../SectionWrapper";
import { Mail, Github, Linkedin, Twitter, MapPin, ArrowRight, Copy, Check } from "lucide-react";
import { useState } from "react";

export const Contact = () => {
    const [copied, setCopied] = useState(false);
    const email = "sharmarudransh@example.com"; // Replace with actual email

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <SectionWrapper id="contact" className="mb-20">
            <div className="max-w-7xl mx-auto w-full">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
                    <span className="bg-clip-text text-transparent bg-linear-to-r from-pink-400 to-indigo-400">
                        Let's Connect
                    </span>
                </h2>

                <BentoGrid>
                    {/* Socials - Large Card */}
                    <BentoCard className="md:col-span-2 md:row-span-1">
                        <div className="p-8 flex flex-col justify-center h-full bg-linear-to-br from-indigo-900/20 to-black/40">
                            <h3 className="text-3xl font-bold mb-6">Find me online</h3>
                            <div className="flex flex-wrap gap-4">
                                <SocialLink href="https://github.com" icon={Github} label="GitHub" />
                                <SocialLink href="https://linkedin.com" icon={Linkedin} label="LinkedIn" />
                                <SocialLink href="https://twitter.com" icon={Twitter} label="Twitter" />
                            </div>
                        </div>
                    </BentoCard>

                    {/* Location Card */}
                    <BentoCard className="md:col-span-1">
                        <div className="p-6 h-full flex flex-col items-center justify-center text-center bg-linear-to-br from-emerald-900/20 to-black/40">
                            <div className="bg-emerald-500/10 p-4 rounded-full mb-4">
                                <MapPin className="w-8 h-8 text-emerald-400" />
                            </div>
                            <h3 className="text-xl font-bold text-zinc-200">Based in</h3>
                            <p className="text-zinc-400">India</p>
                        </div>
                    </BentoCard>

                    {/* Email Card */}
                    <BentoCard className="md:col-span-3">
                        <div className="p-8 flex flex-col md:flex-row items-center justify-between gap-6 bg-linear-to-r from-zinc-900 to-black border border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="bg-white/5 p-4 rounded-full">
                                    <Mail className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-zinc-200">Drop me an email</h3>
                                    <p className="text-zinc-400">Open for opportunities & collaborations</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 bg-black/50 p-2 pl-4 rounded-full border border-white/10 w-full md:w-auto">
                                <span className="text-zinc-300 font-mono text-sm truncate mr-2">{email}</span>
                                <button
                                    onClick={handleCopy}
                                    className="p-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full transition-colors"
                                >
                                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                </button>
                                <a
                                    href={`mailto:${email}`}
                                    className="p-2 bg-white text-black rounded-full hover:bg-zinc-200 transition-colors"
                                >
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </BentoCard>
                </BentoGrid>
            </div>
        </SectionWrapper>
    );
};

const SocialLink = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 rounded-full transition-all group"
    >
        <Icon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
        <span className="text-zinc-300 group-hover:text-white font-medium">{label}</span>
    </a>
);
