"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

const bars = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  baseHeight: 20 + Math.sin(i * 0.3) * 40 + Math.random() * 20,
  speed: 0.5 + Math.random() * 0.8,
  delay: (i * 0.05).toFixed(2),
}));

export default function VisualizerSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mouseOnBars, setMouseOnBars] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      const x = e.clientX - rect.left;
      const barWidth = rect.width / bars.length;
      const barIndex = Math.floor(x / barWidth);
      setHoveredBar(barIndex);
    };

    const handleMouseLeave = () => {
      setMouseOnBars(false);
      setHoveredBar(null);
    };

    const container = containerRef.current;
    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("mouseenter", () => setMouseOnBars(true));

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      container.removeEventListener("mouseenter", () => setMouseOnBars(true));
    };
  }, []);

  return (
    <section id="gallery" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-text-secondary mb-6">
            Live Demo
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            See the Music
            <br />
            <span className="gradient-text">Come Alive</span>
          </h2>
        </div>

        <div
          ref={containerRef}
          className="glass rounded-3xl p-8 md:p-12 max-w-4xl mx-auto relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-violet-600/5 via-transparent to-cyan-500/5 pointer-events-none" />
          
          <div className="flex items-end justify-center h-64 gap-1 relative">
            {bars.map((bar) => {
              const isHovered = hoveredBar === bar.id;
              const heightMultiplier = isHovered && mouseOnBars ? 1.5 : 1;
              
              return (
                <div
                  key={bar.id}
                  className="w-2 md:w-3 rounded-full transition-all duration-150"
                  style={{
                    height: `${bar.baseHeight}px`,
                    background: isHovered && mouseOnBars
                      ? "linear-gradient(to top, #8b5cf6, #06b6d4)"
                      : "linear-gradient(to top, rgba(139, 92, 246, 0.6), rgba(6, 182, 212, 0.8))",
                    animation: isPlaying
                      ? `bar-dance ${bar.speed}s ease-in-out infinite`
                      : "none",
                    animationDelay: `${bar.delay}s`,
                    transform: isPlaying ? `scaleY(${isHovered && mouseOnBars ? heightMultiplier : 1})` : "scaleY(0.3)",
                    boxShadow: isPlaying
                      ? "0 0 10px rgba(139, 92, 246, 0.5)"
                      : "none",
                  }}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center btn-glow group"
            >
              {isPlaying ? (
                <Pause size={28} className="text-white" />
              ) : (
                <Play size={28} className="text-white ml-1" />
              )}
            </button>
            
            <div className="flex items-center gap-3 glass px-4 py-2 rounded-full">
              <Volume2 size={20} className="text-text-secondary" />
              <div className="w-24 h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full transition-all duration-300"
                  style={{ width: isPlaying ? "70%" : "30%" }}
                />
              </div>
            </div>
          </div>

          {isPlaying && (
            <div className="absolute bottom-4 right-4 flex items-center gap-2 text-sm text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Live
            </div>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {["Electronic", "Jazz", "Classical", "Rock", "Hip Hop"].map((genre, i) => (
            <button
              key={genre}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                i === 0
                  ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                  : "glass text-text-secondary hover:bg-white/10 hover:text-white"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
