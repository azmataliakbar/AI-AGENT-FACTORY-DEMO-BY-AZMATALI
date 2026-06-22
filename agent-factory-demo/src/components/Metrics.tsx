"use client";

import { useEffect, useRef, useState } from "react";

interface Metric {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  icon: string;
  color: string;
  gradient: string;
}

const metrics: Metric[] = [
  { label: "Emails Processed", value: 125, suffix: "", icon: "📧", color: "accent-purple", gradient: "from-accent-purple to-accent-blue" },
  { label: "Avg Processing Time", value: 45, suffix: "s", prefix: "", icon: "⚡", color: "accent-cyan", gradient: "from-accent-cyan to-accent-blue" },
  { label: "Human Time Saved", value: 22, suffix: "h", icon: "⏱️", color: "accent-green", gradient: "from-accent-green to-emerald-500" },
  { label: "Approval Rate", value: 94, suffix: "%", icon: "✅", color: "accent-pink", gradient: "from-accent-pink to-accent-purple" },
];

function AnimatedCounter({
  value,
  suffix,
  prefix,
}: {
  value: number;
  suffix: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1500;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {prefix || ""}
      {count}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100");
          entry.target.classList.remove("opacity-0", "translate-y-8");
        }
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="metrics" className="section-padding py-16 md:py-24 px-3 xs:px-4 bg-dark-bg">
      <div
        ref={sectionRef}
        className="max-w-6xl mx-auto opacity-0 translate-y-8 transition-all duration-1000 ease-out"
      >
        <div className="text-center mb-8 xs:mb-10 md:mb-16">
          <h2 className="section-heading text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-2 xs:mb-3 md:mb-4">
            Metrics <span className="gradient-text-purple">Dashboard</span>
          </h2>
          <p className="section-subheading text-[11px] xs:text-sm md:text-base text-white/50 max-w-xl mx-auto px-2 xs:px-0">
            Real results from deploying the AI Email Processing Agent.
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className="card-padding glass rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 text-center hover:border-white/10 transition-all duration-300 hover:scale-105 group"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div
                className={`w-10 xs:w-12 h-10 xs:h-12 rounded-lg xs:rounded-xl bg-gradient-to-br ${metric.gradient} flex items-center justify-center text-lg xs:text-xl mx-auto mb-2 xs:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                {metric.icon}
              </div>
              <p className="stat-value text-2xl xs:text-3xl md:text-4xl font-bold text-white mb-0.5 xs:mb-1">
                <AnimatedCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  prefix={metric.prefix}
                />
              </p>
              <p className="text-[11px] xs:text-xs sm:text-sm text-white/40">{metric.label}</p>

              {/* Mini sparkline bar */}
              <div className="mt-2 xs:mt-3 md:mt-4 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${metric.gradient} animate-progress`}
                  style={{ width: `${Math.min(100, metric.value)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
