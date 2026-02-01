"use client";

import { BentoCard, BentoGrid } from "../BentoGrid";
import SectionWrapper from "../SectionWrapper";
import { FolderGit2, ExternalLink, Github } from "lucide-react";

export const Projects = () => {
    return (
        <SectionWrapper>
            <div className="max-w-7xl mx-auto w-full">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
                    <span className="bg-clip-text text-transparent bg-linear-to-r from-emerald-400 to-cyan-400">
                        Featured Deployments
                    </span>
                </h2>

                <BentoGrid>
                    {/* Project 1 */}
                    <BentoCard className="md:col-span-2">
                        <div className="p-6 flex flex-col h-full bg-linear-to-br from-indigo-900/40 to-black/40">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-indigo-500/20 rounded-lg">
                                    <FolderGit2 className="w-8 h-8 text-indigo-400" />
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><Github className="w-5 h-5" /></button>
                                    <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><ExternalLink className="w-5 h-5" /></button>
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Neural Network Visualizer</h3>
                            <p className="text-zinc-400 mb-6 flex-grow">
                                An interactive web application to visualize how neural networks learn.
                                Built with Next.js and TensorFlow.js, featuring real-time training visualization.
                            </p>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-300 text-xs rounded-full border border-indigo-500/20">TensorFlow.js</span>
                                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-300 text-xs rounded-full border border-indigo-500/20">Next.js</span>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Project 2 */}
                    <BentoCard className="md:col-span-1">
                        <div className="p-6 flex flex-col h-full bg-linear-to-br from-purple-900/40 to-black/40">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-purple-500/20 rounded-lg">
                                    <FolderGit2 className="w-8 h-8 text-purple-400" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Portfolio v1</h3>
                            <p className="text-zinc-400 mb-4 text-sm flex-grow">
                                My previous portfolio site. A testament to my growth as a developer.
                            </p>
                            <div className="flex gap-2 mt-auto">
                                <span className="px-3 py-1 bg-purple-500/10 text-purple-300 text-xs rounded-full border border-purple-500/20">React</span>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Project 3 placeholder */}
                    <BentoCard className="md:col-span-3">
                        <div className="p-6 flex items-center justify-center min-h-[150px] border-2 border-dashed border-white/10 rounded-lg">
                            <p className="text-zinc-500">More Projects Coming Soon...</p>
                        </div>
                    </BentoCard>
                </BentoGrid>
            </div>
        </SectionWrapper>
    );
};
