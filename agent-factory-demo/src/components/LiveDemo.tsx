"use client";

import { useState, useRef, useEffect } from "react";

type StepKey = "reading" | "categorizing" | "prioritizing" | "drafting";

interface StepData {
  key: StepKey;
  label: string;
  icon: string;
  color: string;
  content: string | { label: string; value: string }[];
}

const steps: StepData[] = [
  {
    key: "reading",
    label: "Reading Email",
    icon: "📖",
    color: "accent-blue",
    content: [{ label: "Detected Intent", value: "Damaged Product — Replacement Request" }],
  },
  {
    key: "categorizing",
    label: "Categorizing",
    icon: "📂",
    color: "accent-purple",
    content: [{ label: "Category", value: "Support Request" }],
  },
  {
    key: "prioritizing",
    label: "Determining Priority",
    icon: "⚡",
    color: "accent-yellow",
    content: [{ label: "Priority", value: "Medium" }],
  },
  {
    key: "drafting",
    label: "Drafting Reply",
    icon: "✍️",
    color: "accent-cyan",
    content:
      "Hello,\n\nThank you for contacting us.\n\nWe sincerely apologize for receiving a damaged item. We would be happy to arrange a replacement at no cost.\n\nTo proceed, please provide your order number and a photo of the damaged product.\n\nBest regards,\nSupport Team",
  },
];

const SAMPLE_EMAIL =
  "Hello,\n\nI purchased Product X last week.\nThe item arrived damaged.\nCan I receive a replacement?\n\nThank you.";

export default function LiveDemo({
  onProcessComplete,
}: {
  onProcessComplete: () => void;
}) {
  const [emailText, setEmailText] = useState(SAMPLE_EMAIL);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [stepData, setStepData] = useState<Record<StepKey, boolean>>({
    reading: false,
    categorizing: false,
    prioritizing: false,
    drafting: false,
  });
  const sectionRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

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

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleProcess = () => {
    if (isProcessing || !emailText.trim()) return;

    setIsProcessing(true);
    setCurrentStep(-1);
    setStepData({ reading: false, categorizing: false, prioritizing: false, drafting: false });

    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    steps.forEach((step, i) => {
      const t = setTimeout(
        () => {
          setCurrentStep(i);
          setStepData((prev) => ({ ...prev, [step.key]: true }));
          if (i === steps.length - 1) {
            setTimeout(() => {
              setIsProcessing(false);
              onProcessComplete();
            }, 800);
          }
        },
        (i + 1) * 1000
      );
      timersRef.current.push(t);
    });
  };

  const resetDemo = () => {
    timersRef.current.forEach(clearTimeout);
    setIsProcessing(false);
    setCurrentStep(-1);
    setStepData({ reading: false, categorizing: false, prioritizing: false, drafting: false });
  };

  return (
    <section id="demo" className="section-padding py-16 md:py-24 px-3 xs:px-4 bg-dark-bg">
      <div
        ref={sectionRef}
        className="max-w-4xl mx-auto opacity-0 translate-y-8 transition-all duration-1000 ease-out"
      >
        {/* Section header */}
        <div className="text-center mb-6 xs:mb-8 md:mb-12">
          <h2 className="section-heading text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold mb-2 xs:mb-3 md:mb-4">
            Live <span className="gradient-text-cyan">Interactive Demo</span>
          </h2>
          <p className="section-subheading text-[11px] xs:text-sm md:text-base text-white/50 max-w-xl mx-auto px-2 xs:px-0">
            Watch the AI agent process an email in real-time, step by step.
          </p>
        </div>

        {/* Input area */}
        <div className="card-padding glass rounded-xl xs:rounded-2xl p-3 xs:p-4 sm:p-5 md:p-6 mb-4 xs:mb-6">
          <label className="demo-label block text-[11px] xs:text-xs sm:text-sm font-medium text-white/60 mb-1 xs:mb-2">
            Incoming Customer Email
          </label>
          <textarea
            value={emailText}
            onChange={(e) => setEmailText(e.target.value)}
            disabled={isProcessing}
            rows={4}
            className="demo-textarea w-full bg-white/5 border border-white/10 rounded-lg xs:rounded-xl p-3 xs:p-4 text-white text-xs xs:text-sm focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/30 transition-all resize-none disabled:opacity-50"
            placeholder="Paste an email here..."
          />
          <div className="btn-stack flex flex-col xs:flex-row items-stretch xs:items-center gap-2 xs:gap-3 mt-3 xs:mt-4">
            <button
              onClick={handleProcess}
              disabled={isProcessing || !emailText.trim()}
              className="btn-full px-4 xs:px-5 sm:px-6 py-2.5 xs:py-2.5 rounded-lg xs:rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-medium text-xs xs:text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 touch-target"
            >
              {isProcessing ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-3.5 xs:w-4 h-3.5 xs:h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-3.5 xs:w-4 h-3.5 xs:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  </svg>
                  Process Email
                </span>
              )}
            </button>
            {currentStep >= 0 && !isProcessing && (
              <button
                onClick={resetDemo}
                className="btn-full px-3 xs:px-4 py-2.5 xs:py-2.5 rounded-lg xs:rounded-xl border border-white/10 text-white/60 text-xs xs:text-sm hover:bg-white/5 transition-all touch-target"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Processing visualization */}
        <div className="space-y-2 xs:space-y-3">
          {steps.map((step, i) => (
            <div
              key={step.key}
              className={`glass rounded-lg xs:rounded-xl overflow-hidden transition-all duration-500 ${
                stepData[step.key]
                  ? "opacity-100 max-h-[500px] border-l-2"
                  : "opacity-30 max-h-12 xs:max-h-16"
              }`}
              style={{
                borderLeftColor: stepData[step.key]
                  ? `var(--color-${step.color})`
                  : "transparent",
              }}
            >
              {/* Step header */}
              <div className="flex items-center gap-2 xs:gap-3 p-2 xs:p-3 md:p-4">
                <span className="text-base xs:text-lg">{step.icon}</span>
                <span className="text-[11px] xs:text-xs sm:text-sm font-medium text-white/80">{step.label}</span>
                {stepData[step.key] && (
                  <span className="ml-auto">
                    <svg className="w-3.5 xs:w-5 h-3.5 xs:h-5 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
                {!stepData[step.key] && currentStep >= 0 && i > currentStep && (
                  <span className="ml-auto text-white/20 text-[10px] xs:text-xs">Waiting...</span>
                )}
              </div>

              {/* Step content */}
              {stepData[step.key] && (
                <div className="px-2 xs:px-3 md:px-4 pb-2 xs:pb-3 md:pb-4 animate-slide-down">
                  <div className="bg-white/5 rounded-lg p-2 xs:p-3 md:p-4">
                    {Array.isArray(step.content) ? (
                      <div className="space-y-1 xs:space-y-2">
                        {step.content.map((item, j) => (
                          <div key={j} className="flex flex-col xs:flex-row xs:items-center justify-between gap-0.5 xs:gap-0">
                            <span className="text-[10px] xs:text-xs text-white/40">{item.label}</span>
                            <span className="text-[11px] xs:text-xs sm:text-sm font-medium text-white/90">{item.value}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <pre className="text-[11px] xs:text-xs sm:text-sm text-white/80 whitespace-pre-wrap font-sans">
                        {step.content}
                      </pre>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Processing progress */}
        {currentStep >= 0 && (
          <div className="mt-4 xs:mt-6">
            <div className="flex justify-between text-[10px] xs:text-xs text-white/40 mb-1 xs:mb-2">
              <span>Progress</span>
              <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
            </div>
            <div className="w-full h-1 xs:h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan animate-progress"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
