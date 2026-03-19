"use client";

import { useState } from "react";
import { Headphones, Sparkles, Globe, Zap } from "lucide-react";

const features = [
  {
    icon: Headphones,
    title: "360° Spatial Audio",
    description: "Immerse yourself in three-dimensional soundscapes that move around you naturally.",
    delay: "0s",
  },
  {
    icon: Sparkles,
    title: "AI Visualizer",
    description: "Intelligent visualizations that react and adapt to every frequency in real-time.",
    delay: "0.1s",
  },
  {
    icon: Globe,
    title: "Cloud Sync",
    description: "Your audio library and preferences sync seamlessly across all your devices.",
    delay: "0.2s",
  },
  {
    icon: Zap,
    title: "Ultra Low Latency",
    description: "Experience audio with imperceptible delay for professional-grade monitoring.",
    delay: "0.3s",
  },
  {
    icon: Headphones,
    title: "Custom EQ Profiles",
    description: "Fine-tune your sound with precision equalizers and save custom presets.",
    delay: "0.4s",
  },
  {
    icon: Sparkles,
    title: "Noise Cancellation",
    description: "Advanced algorithms that remove unwanted ambient sounds intelligently.",
    delay: "0.5s",
  },
];

export default function FeaturesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="features" className="relative py-32 bg-bg-secondary">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-violet-600/10 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-text-secondary mb-6 animate-slide-up">
            Powerful Features
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Everything You Need for
            <br />
            <span className="gradient-text">Perfect Sound</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.2s" }}>
            Professional-grade audio tools wrapped in an interface that feels like magic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group animate-slide-up"
              style={{ animationDelay: feature.delay }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className={`glass rounded-2xl p-8 h-full transition-all duration-500 ${
                  hoveredIndex === index ? "bg-white/10 -translate-y-2" : ""
                } gradient-border`}
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center mb-6 transition-transform duration-300 ${
                    hoveredIndex === index ? "scale-110 rotate-3" : ""
                  }`}
                >
                  <feature.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              </div>
              
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/20 to-cyan-500/20 blur-xl transition-opacity duration-500 -z-10 ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
