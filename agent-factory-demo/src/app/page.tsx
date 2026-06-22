"use client";

import { useState, useRef, useCallback } from "react";
import Hero from "@/components/Hero";
import Workflow from "@/components/Workflow";
import LiveDemo from "@/components/LiveDemo";
import ApprovalPanel from "@/components/ApprovalPanel";
import Metrics from "@/components/Metrics";
import AgentFactoryExplanation from "@/components/AgentFactoryExplanation";

export default function Home() {
  const [showApproval, setShowApproval] = useState(false);
  const demoRef = useRef<HTMLDivElement>(null);

  const handleRunDemo = useCallback(() => {
    setShowApproval(false);
    // Scroll to demo section
    setTimeout(() => {
      const demoSection = document.getElementById("demo");
      if (demoSection) {
        demoSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  }, []);

  const handleProcessComplete = useCallback(() => {
    setShowApproval(true);
    // Scroll to approval after process completes
    setTimeout(() => {
      const approvalSection = document.getElementById("approval");
      if (approvalSection) {
        approvalSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 900);
  }, []);

  return (
    <main className="min-h-screen bg-dark-bg text-white">
      {/* Navigation bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-1 xs:px-2 sm:px-4 h-12 xs:h-14 sm:h-16 flex items-center justify-between gap-0.5 xs:gap-1 sm:gap-2">
          <div className="flex items-center gap-0.5 xs:gap-1 sm:gap-3 shrink-0">
            <div className="w-5 xs:w-6 sm:w-7 md:w-8 h-5 xs:h-6 sm:h-7 md:h-8 rounded-lg bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-[8px] xs:text-[10px] sm:text-xs md:text-sm font-bold">
              🏭
            </div>
            <span className="font-semibold text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs hidden sm:block whitespace-nowrap">
              Agent Factory Demo
            </span>
          </div>
          <div className="flex items-center gap-0.5 xs:gap-1 sm:gap-3 md:gap-6 nav-links shrink min-w-0">
            <a href="#workflow" className="text-white/50 hover:text-white transition-colors nav-link-text text-[9px] xs:text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              Workflow
            </a>
            <a href="#demo" className="text-white/50 hover:text-white transition-colors nav-link-text text-[9px] xs:text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              Demo
            </a>
            <a href="#metrics" className="text-white/50 hover:text-white transition-colors nav-link-text text-[9px] xs:text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
              Metrics
            </a>
            <button
              onClick={handleRunDemo}
              className="nav-run-btn px-1.5 xs:px-2 sm:px-3 md:px-4 py-0.5 xs:py-1 sm:py-1.5 rounded-lg bg-gradient-to-r from-accent-purple to-accent-blue text-white text-[8px] xs:text-[10px] sm:text-xs font-medium hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all touch-target whitespace-nowrap"
            >
              Run Demo
            </button>
          </div>
        </div>
      </nav>

      {/* Sections */}
      <Hero onRunDemo={handleRunDemo} />
      <Workflow />

      <div ref={demoRef}>
        <LiveDemo onProcessComplete={handleProcessComplete} />
      </div>

      <div id="approval">
        <ApprovalPanel show={showApproval} />
      </div>

      <Metrics />
      <AgentFactoryExplanation />

      {/* Footer */}
      <footer className="py-10 xs:py-12 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-[10px] xs:text-xs font-bold">
              🏭
            </div>
            <span className="footer-text text-[11px] xs:text-sm text-white/40">AI Agent Factory Demonstration</span>
          </div>
          <p className="footer-text text-[10px] xs:text-xs text-white/20 mb-4">
            This is a demonstration application. No real emails are processed.
            Built for educational purposes to showcase agent workflow automation.
          </p>
          <p className="footer-text text-[11px] xs:text-sm font-semibold">
            <span className="text-white/40">Designed By: </span>
            <span className="bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-green bg-clip-text text-transparent">
              Azmat Ali
            </span>
          </p>
        </div>
      </footer>
    </main>
  );
}
