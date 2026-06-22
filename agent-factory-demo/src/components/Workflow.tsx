"use client";

import { useEffect, useRef, useState } from "react";

type WorkflowType = "before" | "after";

const beforeSteps = [
  { label: "Customer Email", icon: "📧" },
  { label: "Employee Reads", icon: "👤" },
  { label: "Employee Categorizes", icon: "📂" },
  { label: "Employee Drafts Response", icon: "✍️" },
  { label: "Manager Reviews", icon: "👁️" },
  { label: "Customer Receives Reply", icon: "✅" },
];

const afterSteps = [
  { label: "Customer Email", icon: "📧" },
  { label: "AI Agent Reads", icon: "🤖" },
  { label: "AI Agent Categorizes", icon: "📂" },
  { label: "AI Agent Prioritizes", icon: "⚡" },
  { label: "AI Agent Drafts Reply", icon: "✍️" },
  { label: "Manager Approves", icon: "👁️" },
  { label: "Customer Receives Reply", icon: "✅" },
];

function WorkflowCard({
  type,
  steps,
  time,
  humanSteps,
  automation,
}: {
  type: WorkflowType;
  steps: { label: string; icon: string }[];
  time: string;
  humanSteps: number;
  automation: string;
}) {
  const [visibleSteps, setVisibleSteps] = useState<number>(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const isBefore = type === "before";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setInterval(() => {
            setVisibleSteps((prev) => {
              if (prev >= steps.length) {
                clearInterval(timer);
                return prev;
              }
              return prev + 1;
            });
          }, 200);
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.2 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [steps.length]);

  return (
    <div
      ref={cardRef}
      className={`glass rounded-xl xs:rounded-2xl p-3 xs:p-5 sm:p-6 md:p-8 transition-all duration-500 ${
        isBefore
          ? "hover:border-accent-orange/30 hover:shadow-[0_0_30px_rgba(249,115,22,0.1)]"
          : "hover:border-accent-green/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)]"
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 xs:gap-3 mb-3 xs:mb-4 md:mb-6">
        <div
          className={`w-8 xs:w-10 h-8 xs:h-10 rounded-lg xs:rounded-xl flex items-center justify-center text-base xs:text-lg ${
            isBefore ? "bg-accent-orange/10" : "bg-accent-green/10"
          }`}
        >
          {isBefore ? "🔴" : "🟢"}
        </div>
        <div>
          <h3 className={`text-sm xs:text-base md:text-lg font-bold ${isBefore ? "text-accent-orange" : "text-accent-green"}`}>
            {isBefore ? "BEFORE AI" : "AFTER AI"}
          </h3>
          <p className="text-[10px] xs:text-xs text-white/40">Workflow</p>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-0">
        {steps.map((step, i) => (
          <div key={i} className="relative">
            <div
              className={`flex items-center gap-2 xs:gap-3 p-2 xs:p-3 rounded-lg xs:rounded-xl transition-all duration-500 ${
                i < visibleSteps
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4"
              } ${
                isBefore && i === 3
                  ? "bg-accent-orange/5 border border-accent-orange/10"
                  : !isBefore && (i === 3 || i === 4)
                  ? "bg-accent-green/5 border border-accent-green/10"
                  : ""
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="text-base xs:text-lg shrink-0">{step.icon}</span>
              <span className="text-[11px] xs:text-xs sm:text-sm text-white/80">{step.label}</span>
              {i < visibleSteps && (
                <span className="ml-auto text-accent-green shrink-0">
                  <svg className="w-3 xs:w-4 h-3 xs:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
              )}
            </div>
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div
                className={`ml-4 xs:ml-5 w-0.5 h-4 xs:h-6 transition-all duration-700 ${
                  i < visibleSteps - 1
                    ? isBefore
                      ? "bg-accent-orange/30"
                      : "bg-accent-green/30"
                    : "bg-white/5"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-1 xs:gap-2 md:gap-3 mt-3 xs:mt-4 md:mt-6 pt-3 xs:pt-4 md:pt-6 border-t border-white/5">
        <div className="text-center">
          <p className="stat-value text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-white">{time}</p>
          <p className="text-[10px] xs:text-xs text-white/40 mt-0.5 xs:mt-1">Time Required</p>
        </div>
        <div className="text-center">
          <p className="stat-value text-base xs:text-lg sm:text-xl md:text-2xl font-bold text-white">{humanSteps}</p>
          <p className="text-[10px] xs:text-xs text-white/40 mt-0.5 xs:mt-1">Human Steps</p>
        </div>
        <div className="text-center">
          <p
            className={`stat-value text-base xs:text-lg sm:text-xl md:text-2xl font-bold ${
              isBefore ? "text-accent-orange" : "text-accent-green"
            }`}
          >
            {automation}
          </p>
          <p className="text-[10px] xs:text-xs text-white/40 mt-0.5 xs:mt-1">Automation</p>
        </div>
      </div>
    </div>
  );
}

export default function Workflow() {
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
    <section id="workflow" className="section-padding py-16 md:py-24 px-3 xs:px-4 bg-dark-bg">
      <div
        ref={sectionRef}
        className="max-w-6xl mx-auto opacity-0 translate-y-8 transition-all duration-1000 ease-out"
      >
        {/* Section header */}
        <div className="text-center mb-8 xs:mb-10 md:mb-16">
          <h2 className="section-heading text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-2 xs:mb-3 md:mb-4">
            Before vs{" "}
            <span className="gradient-text-purple">After AI</span>
          </h2>
          <p className="section-subheading text-[11px] xs:text-sm md:text-base text-white/50 max-w-xl mx-auto px-2 xs:px-0">
            See how an AI Agent transforms a multi-step human workflow
            into a streamlined automated process.
          </p>
        </div>

        {/* Workflow cards */}
        <div className="grid md:grid-cols-2 gap-4 xs:gap-6 md:gap-8">
          <WorkflowCard
            type="before"
            steps={beforeSteps}
            time="15 min"
            humanSteps={4}
            automation="0%"
          />
          <WorkflowCard
            type="after"
            steps={afterSteps}
            time="2 min"
            humanSteps={1}
            automation="80%"
          />
        </div>

        {/* Comparison arrow */}
        <div className="flex justify-center mt-6 xs:mt-8 md:mt-10">
          <div className="glass rounded-full px-3 xs:px-4 md:px-6 py-2 xs:py-2.5 md:py-3 flex items-center gap-1 xs:gap-2 md:gap-3">
            <span className="text-accent-orange font-semibold text-[10px] xs:text-xs md:text-sm">15 min</span>
            <svg className="w-3 xs:w-4 md:w-5 h-3 xs:h-4 md:h-5 text-accent-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span className="text-accent-green font-semibold text-[10px] xs:text-xs md:text-sm">2 min</span>
            <span className="ml-1 xs:ml-2 text-[9px] xs:text-xs text-white/40 bg-accent-green/10 px-1.5 xs:px-2 py-0.5 rounded-full">
              -87% faster
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
