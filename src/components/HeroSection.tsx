"use client";

import { useEffect, useRef } from "react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      container.style.setProperty("--mouse-x", `${x}%`);
      container.style.setProperty("--mouse-y", `${y}%`);
    };

    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at var(--mouse-x, 50%) var(--mouse-y, 50%), 
            rgba(139, 92, 246, 0.15) 0%, 
            transparent 50%),
          radial-gradient(ellipse at 20% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 40%),
          radial-gradient(ellipse at 80% 20%, rgba(236, 72, 153, 0.1) 0%, transparent 40%),
          #0a0a0f
        `,
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-glow animate-orb" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="animate-float">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Feel the Rhythm</span>
            <br />
            <span className="text-white">See the Sound</span>
          </h1>
        </div>
        
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          Transform your audio experience with immersive visualizations 
          that breathe life into every beat, melody, and rhythm.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 via-cyan-500 to-pink-500 text-white font-semibold text-lg btn-glow group">
            <span className="flex items-center justify-center gap-2">
              Start Free Trial
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
          <button className="px-8 py-4 rounded-full glass text-white font-semibold text-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch Demo
          </button>
        </div>

        <div className="mt-20 relative animate-float-delayed">
          <SoundWaveSVG />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent" />
    </section>
  );
}

function SoundWaveSVG() {
  return (
    <svg viewBox="0 0 800 200" className="w-full max-w-4xl mx-auto h-48" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="50%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {Array.from({ length: 60 }).map((_, i) => {
        const x = (i / 60) * 800;
        const delay = (i * 0.05).toFixed(2);
        const height = 20 + Math.sin(i * 0.3) * 30 + Math.sin(i * 0.7) * 20;
        return (
          <rect
            key={i}
            x={x}
            y={100 - height / 2}
            width="6"
            height={height}
            rx="3"
            fill="url(#waveGradient)"
            opacity="0.8"
            filter="url(#glow)"
            style={{
              animation: `bar-dance ${0.8 + (i % 5) * 0.2}s ease-in-out infinite`,
              animationDelay: `${delay}s`,
              transformOrigin: "center",
            }}
          />
        );
      })}
    </svg>
  );
}
