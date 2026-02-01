"use client";

import { BentoCard, BentoGrid } from "../BentoGrid";
import SectionWrapper from "../SectionWrapper";
import { Cpu, Code2, Globe, Database, Brain, Rocket } from "lucide-react";

export const About = () => {
    return (
        <SectionWrapper>
            <div className="max-w-7xl mx-auto w-full">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
                    <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-400 to-purple-400">
                        Beyond the Code
                    </span>
                </h2>

                <BentoGrid>
                    {/* Bio Card */}
                    <BentoCard className="md:col-span-2 md:row-span-1">
                        <div className="flex flex-col h-full justify-center p-6">
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <Brain className="w-6 h-6 text-indigo-400" /> The Mindset
                            </h3>
                            <p className="text-zinc-300 leading-relaxed text-lg">
                                I don't just write code; I architect solutions. As a BCA student specializing in AI/ML,
                                I bridge the gap between theoretical intelligence and practical application.
                                My passion lies in creating systems that learn, adapt, and evolve.
                            </p>
                        </div>
                    </BentoCard>

                    {/* Stats/Quick Info */}
                    <BentoCard className="md:col-span-1 md:row-span-1">
                        <div className="flex flex-col justify-center h-full p-6 text-center">
                            <div className="text-4xl font-bold text-white mb-2">Sem-2</div>
                            <div className="text-zinc-400 uppercase tracking-wider text-sm">Targeting Excellence</div>
                            <div className="mt-6 text-4xl font-bold text-white mb-2">10+</div>
                            <div className="text-zinc-400 uppercase tracking-wider text-sm">Projects Built</div>
                        </div>
                    </BentoCard>

                    {/* Tech Stack - Main */}
                    <BentoCard className="md:col-span-3">
                        <div className="p-6">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Cpu className="w-6 h-6 text-purple-400" /> Technical Arsenal
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    { name: "Next.js", icon: Globe, color: "text-white" },
                                    { name: "Python", icon: Code2, color: "text-yellow-400" },
                                    { name: "TensorFlow", icon: Brain, color: "text-orange-400" },
                                    { name: "Tailwind", icon: Rocket, color: "text-cyan-400" },
                                    { name: "React", icon: Globe, color: "text-blue-400" },
                                    { name: "TypeScript", icon: Code2, color: "text-blue-600" },
                                    { name: "Node.js", icon: Database, color: "text-green-500" },
                                    { name: "PostgreSQL", icon: Database, color: "text-blue-300" }
                                ].map((tech) => (
                                    <div key={tech.name} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                                        <tech.icon className={`w-5 h-5 ${tech.color}`} />
                                        <span className="font-medium text-zinc-200">{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </BentoCard>
                </BentoGrid>
            </div>
        </SectionWrapper>
    );
};
