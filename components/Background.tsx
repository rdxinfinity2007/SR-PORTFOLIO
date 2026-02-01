"use client";

import { useEffect, useRef } from "react";

export default function Background() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let particles: Particle[] = [];
        let animationFrameId: number;
        let scrollY = 0;
        let scrollVelocity = 0;
        let lastScrollY = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            x: number;
            y: number;
            baseSize: number;
            size: number;
            speedX: number;
            speedY: number;
            color: string;
            baseSpeedX: number;
            baseSpeedY: number;

            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                this.baseSize = Math.random() * 5 + 1;
                this.size = this.baseSize;
                this.baseSpeedX = Math.random() * 0.5 - 0.25;
                this.baseSpeedY = Math.random() * 0.5 - 0.25;
                this.speedX = this.baseSpeedX;
                this.speedY = this.baseSpeedY;
                this.color = `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 100
                    }, 255, ${Math.random() * 0.3 + 0.1})`;
            }

            update() {
                // React to scroll velocity
                const scrollEffect = scrollVelocity * 0.5;
                this.speedY = this.baseSpeedY + scrollEffect;
                this.speedX = this.baseSpeedX + scrollEffect * 0.2;

                // Size pulsates with scroll (ensure always positive)
                const scrollProgress = scrollY / (document.documentElement.scrollHeight - window.innerHeight);
                this.size = Math.max(0.5, this.baseSize + Math.sin(scrollProgress * Math.PI * 2) * 2);

                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > canvas!.width) this.x = 0;
                if (this.x < 0) this.x = canvas!.width;
                if (this.y > canvas!.height) this.y = 0;
                if (this.y < 0) this.y = canvas!.height;
            }

            draw() {
                if (!ctx) return;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            const particleCount = Math.min(window.innerWidth / 10, 100);
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw connections between nearby particles (intensity based on scroll velocity)
            const connectionDistance = 150 + Math.abs(scrollVelocity) * 50;
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        const opacity = 0.15 * (1 - distance / connectionDistance) * (1 + Math.abs(scrollVelocity) * 0.5);
                        ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                        ctx.lineWidth = 1 + Math.abs(scrollVelocity) * 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw and update particles
            particles.forEach((particle) => {
                particle.update();
                particle.draw();
            });

            // Dampen scroll velocity
            scrollVelocity *= 0.95;

            animationFrameId = requestAnimationFrame(animate);
        };

        const handleScroll = () => {
            scrollY = window.scrollY;
            scrollVelocity = scrollY - lastScrollY;
            lastScrollY = scrollY;
        };

        window.addEventListener("resize", resize);
        window.addEventListener("scroll", handleScroll);
        resize();
        animate();

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("scroll", handleScroll);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 -z-10 h-full w-full bg-black"
        />
    );
}
