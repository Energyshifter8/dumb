"use client";

import { useRef, useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Music Producer",
    avatar: "SC",
    content: "SoundWave transformed how I mix and master tracks. The real-time visualizer helps me catch frequency clashes instantly.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Audiophile",
    avatar: "MJ",
    content: "The spatial audio is mind-blowing. I've never experienced my vinyl collection this way before. It's like hearing everything new.",
    rating: 5,
  },
  {
    name: "Emma Rodriguez",
    role: "DJ & Producer",
    avatar: "ER",
    content: "Used by the biggest names in the industry, and now I see why. The UI is gorgeous and the audio quality is pristine.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Sound Designer",
    avatar: "DP",
    content: "Finally, a tool that makes sound design as visual as it is auditory. My workflow has accelerated dramatically.",
    rating: 5,
  },
  {
    name: "Luna Martinez",
    role: "Podcaster",
    avatar: "LM",
    content: "The noise cancellation is incredible. My recordings sound studio-quality even when working from cafes.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    const handleMouseDown = (e: MouseEvent) => {
      setIsDragging(true);
      setStartX(e.pageX - slider.offsetLeft);
      setScrollLeft(slider.scrollLeft);
    };

    const handleMouseUp = () => setIsDragging(false);
    const handleMouseLeave = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener("mousedown", handleMouseDown);
    slider.addEventListener("mouseup", handleMouseUp);
    slider.addEventListener("mouseleave", handleMouseLeave);
    slider.addEventListener("mousemove", handleMouseMove);

    return () => {
      slider.removeEventListener("mousedown", handleMouseDown);
      slider.removeEventListener("mouseup", handleMouseUp);
      slider.removeEventListener("mouseleave", handleMouseLeave);
      slider.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDragging, startX, scrollLeft]);

  return (
    <section id="testimonials" className="relative py-32 bg-bg-secondary overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-sm text-text-secondary mb-6">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Loved by
            <span className="gradient-text"> Audio Creators</span>
          </h2>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-hidden pb-4 cursor-grab active:cursor-grabbing snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[400px] glass rounded-2xl p-8 snap-center group hover:bg-white/10 transition-colors"
            >
              <Quote
                size={40}
                className="text-violet-500/50 mb-4 group-hover:text-violet-500 transition-colors"
              />

              <p className="text-white/90 text-lg leading-relaxed mb-8">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-text-secondary">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
