"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, User, Briefcase, Mail } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const navItems = [
    { name: "Home", link: "#", icon: Home },
    { name: "About", link: "#about", icon: User },
    { name: "Projects", link: "#projects", icon: Briefcase },
    { name: "Contact", link: "#contact", icon: Mail },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <AnimatePresence>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={cn(
                    "fixed top-0 inset-x-0 z-50 h-16 transition-all duration-300 mx-auto max-w-7xl md:mt-4 md:rounded-full",
                    scrolled || mobileMenuOpen
                        ? "bg-black/80 backdrop-blur-md border border-white/10 shadow-lg md:w-[90%]"
                        : "bg-transparent md:w-full"
                )}
            >
                <div className="h-full px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="#" className="text-xl font-bold tracking-tighter text-white z-50">
                        SR<span className="text-indigo-500">.</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex gap-8">
                        {navItems.map((item, idx) => (
                            <Link
                                key={idx}
                                href={item.link}
                                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-2 group"
                            >
                                <span>{item.name}</span>
                                <span className="h-1 w-1 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden z-50 text-zinc-200"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>

                    {/* Mobile Nav Overlay */}
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="absolute inset-x-0 top-16 mx-4 p-4 rounded-xl bg-zinc-900/90 backdrop-blur-xl border border-white/10 md:hidden flex flex-col gap-4 shadow-2xl"
                        >
                            {navItems.map((item, idx) => (
                                <Link
                                    key={idx}
                                    href={item.link}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors text-zinc-200"
                                >
                                    <item.icon className="w-5 h-5 text-indigo-400" />
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </div>
            </motion.header>
        </AnimatePresence>
    );
};
