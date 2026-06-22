"use client";

import { useEffect, useRef } from "react";

const pipelineSteps = [
  {
    label: "Input",
    icon: "📥",
    description: "Customer email arrives",
    gradient: "from-accent-purple to-accent-blue",
  },
  {
    label: "Workflow",
    icon: "⚙️",
    description: "Read → Categorize → Prioritize → Draft",
    gradient: "from-accent-blue to-accent-cyan",
  },
  {
    label: "Decision Logic",
    icon: "🧠",
    description: "AI determines intent & priority",
    gradient: "from-accent-cyan to-accent-green",
  },
  {
    label: "Output",
    icon: "📤",
    description: "Draft response ready for approval",
    gradient: "from-accent-green to-accent-purple",
  },
];

export default function AgentFactoryExplanation() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100");
          entry.target.classList.remove("opacity-0", "translate-y-8");
          // Animate the pipeline line
          if (lineRef.current) {
            lineRef.current.style.width = "100%";
          }
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding py-16 md:py-24 px-3 xs:px-4 bg-dark-bg relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05)_0%,transparent_70%)]" />

      <div
        ref={sectionRef}
        className="max-w-5xl mx-auto relative z-10 opacity-0 translate-y-8 transition-all duration-1000 ease-out"
      >
        <div className="text-center mb-8 xs:mb-10 md:mb-16">
          <h2 className="section-heading text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-2 xs:mb-3 md:mb-4">
            How the <span className="gradient-text-full">Agent Factory</span> Works
          </h2>
          <p className="section-subheading text-[11px] xs:text-xs sm:text-sm text-white/40 max-w-2xl mx-auto px-2 xs:px-0">
            The Agent Factory is not a chatbot. It is a system for automating repeatable business workflows
            by connecting inputs, processing steps, and outputs into a seamless pipeline.
          </p>
        </div>

        {/* Pipeline */}
        <div className="relative">
          {/* Connecting line */}
          <div
            ref={lineRef}
            className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-green transition-all duration-2000 ease-out"
            style={{ width: "0%" }}
          />

          {/* Steps */}
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 xs:gap-4 md:gap-6">
            {pipelineSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group">
                {/* Icon circle */}
                <div
                  className={`pipeline-icon w-14 xs:w-16 md:w-20 h-14 xs:h-16 md:h-20 rounded-xl xs:rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center text-xl xs:text-2xl mb-2 xs:mb-3 md:mb-4 transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]`}
                >
                  {step.icon}
                </div>

                {/* Arrow connector for mobile */}
                {i < pipelineSteps.length - 1 && (
                  <div className="flex md:hidden justify-center py-0.5 xs:py-1">
                    <svg className="w-4 xs:w-5 h-4 xs:h-5 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}

                {/* Card */}
                <div className="glass rounded-lg xs:rounded-xl p-3 xs:p-4 w-full transition-all duration-500 group-hover:border-white/10">
                  <h3 className="text-sm xs:text-base md:text-lg font-bold text-white mb-0.5 xs:mb-1">{step.label}</h3>
                  <p className="text-[10px] xs:text-xs text-white/40">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key message */}
        <div className="mt-8 xs:mt-10 md:mt-16 glass rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8 text-center border border-accent-purple/10">
          <div className="w-10 xs:w-12 md:w-14 h-10 xs:h-12 md:h-14 rounded-full bg-accent-purple/10 flex items-center justify-center mx-auto mb-2 xs:mb-3 md:mb-4">
            <svg className="w-5 xs:w-6 md:w-7 h-5 xs:h-6 md:h-7 text-accent-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <p className="text-sm xs:text-base md:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            &ldquo;The <span className="text-accent-purple font-semibold">Agent Factory</span> is not a chatbot.{" "}
            It is a system for automating repeatable business workflows.&rdquo;
          </p>
          <p className="text-[11px] xs:text-xs md:text-sm text-white/30 mt-2 xs:mt-3 md:mt-4">
            Deploy once. Automate forever. Let your team focus on what matters.
          </p>
        </div>
      </div>
    </section>
  );
}
