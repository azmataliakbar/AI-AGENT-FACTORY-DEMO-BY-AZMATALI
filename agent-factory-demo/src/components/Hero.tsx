"use client";

import { useEffect, useRef } from "react";

export default function Hero({ onRunDemo }: { onRunDemo: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100");
          entry.target.classList.remove("opacity-0", "translate-y-8");
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Animated background orbs */}
      <div className="hero-orb-lg absolute top-1/4 -left-16 xs:-left-32 w-32 xs:w-96 h-32 xs:h-96 bg-accent-purple/20 rounded-full blur-[60px] xs:blur-[120px] animate-float" />
      <div className="hero-orb absolute bottom-1/4 -right-16 xs:-right-32 w-24 xs:w-80 h-24 xs:h-80 bg-accent-blue/15 rounded-full blur-[50px] xs:blur-[100px] animate-float stagger-3" />
      <div className="hidden xs:block absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[80px] animate-pulse-glow" />

      <div
        ref={sectionRef}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto opacity-0 translate-y-8 transition-all duration-1000 ease-out"
      >
        {/* Badge */}
        <div className="hero-badge inline-flex items-center gap-1 xs:gap-2 px-2 xs:px-4 py-1 xs:py-1.5 rounded-full glass text-[10px] xs:text-sm text-accent-purple mb-4 xs:mb-8 border-accent-purple/20 animate-fade-in-up">
          <span className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-accent-purple animate-pulse-glow" />
          Agent Factory Demonstration
        </div>

        {/* Main title */}
        <h1 className="hero-title text-2xl xs:text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-3 xs:mb-6">
          <span className="text-glow-purple">AI Agent Factory</span>
          <br />
          <span className="gradient-text-full">Demonstration</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl text-white/60 max-w-2xl mx-auto mb-6 xs:mb-8 md:mb-12 leading-relaxed px-2 xs:px-0">
          See how one AI agent can automate repetitive email workflows —
          <br className="hidden sm:block" />
          cutting time from <span className="text-accent-orange font-semibold">15 minutes</span> to{" "}
          <span className="text-accent-green font-semibold">2 minutes</span>.
        </p>

        {/* CTA Button */}
        <button
          onClick={onRunDemo}
          className="btn-full group relative inline-flex items-center gap-2 xs:gap-3 px-5 xs:px-7 sm:px-10 py-3 xs:py-4 rounded-xl xs:rounded-2xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-semibold text-xs xs:text-sm sm:text-base md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] active:scale-95 touch-target"
        >
          <span className="relative z-10">Run Demo</span>
          <svg
            className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
          <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        {/* Bottom indicator */}
        <div className="absolute bottom-4 xs:bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="flex flex-col items-center gap-1 xs:gap-2 text-white/30 text-[10px] xs:text-xs">
            <span>Scroll to explore</span>
            <svg className="w-3 h-3 xs:w-4 xs:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
