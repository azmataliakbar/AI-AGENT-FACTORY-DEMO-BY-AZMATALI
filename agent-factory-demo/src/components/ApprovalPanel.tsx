"use client";

import { useState, useEffect, useRef } from "react";

interface ApprovalPanelProps {
  show: boolean;
}

export default function ApprovalPanel({ show }: ApprovalPanelProps) {
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">("pending");
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (show) {
      setStatus("pending");
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        },
        { threshold: 0.2 }
      );
      if (sectionRef.current) observer.observe(sectionRef.current);
      return () => observer.disconnect();
    }
  }, [show]);

  if (!show) return null;

  return (
    <section className="section-padding py-16 md:py-24 px-3 xs:px-4 bg-dark-bg">
      <div
        ref={sectionRef}
        className="max-w-2xl mx-auto opacity-0 translate-y-8 transition-all duration-1000 ease-out"
      >
        <div className="text-center mb-4 xs:mb-6 md:mb-8">
          <h2 className="section-heading text-2xl xs:text-3xl md:text-4xl font-bold mb-1 xs:mb-2">
            Manager <span className="gradient-text-pink">Approval</span>
          </h2>
          <p className="section-subheading text-[11px] xs:text-sm md:text-base text-white/50">Review and approve the AI-generated response.</p>
        </div>

        <div className="approval-card glass rounded-xl xs:rounded-2xl p-4 xs:p-5 sm:p-6 md:p-8 border border-accent-purple/10">
          {status === "pending" && (
            <div className="text-center space-y-4 xs:space-y-5 md:space-y-6">
              {/* Pending illustration */}
              <div className="w-12 xs:w-14 md:w-16 h-12 xs:h-14 md:h-16 rounded-xl xs:rounded-2xl bg-accent-yellow/10 flex items-center justify-center mx-auto">
                <svg className="w-6 xs:w-7 md:w-8 h-6 xs:h-7 md:h-8 text-accent-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm xs:text-base md:text-lg font-semibold text-white mb-1">Response Ready for Review</p>
                <p className="text-[11px] xs:text-xs md:text-sm text-white/40">The AI has drafted a response. Would you like to approve it?</p>
              </div>

              {/* Draft preview */}
              <div className="bg-white/5 rounded-lg xs:rounded-xl p-3 xs:p-4 text-left text-[11px] xs:text-xs md:text-sm text-white/70 leading-relaxed">
                <p>Hello,</p>
                <br />
                <p>Thank you for contacting us.</p>
                <p>We sincerely apologize for receiving a damaged item. We would be happy to arrange a replacement at no cost.</p>
                <br />
                <p>To proceed, please provide your order number and a photo of the damaged product.</p>
                <br />
                <p>Best regards,</p>
                <p>Support Team</p>
              </div>

              {/* Actions */}
              <div className="approval-actions flex flex-col xs:flex-row items-stretch xs:items-center justify-center gap-3 xs:gap-4">
                <button
                  onClick={() => setStatus("approved")}
                  className="px-6 xs:px-7 md:px-8 py-2.5 xs:py-3 rounded-lg xs:rounded-xl bg-gradient-to-r from-accent-green to-emerald-500 text-white font-semibold text-xs xs:text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] active:scale-95 touch-target"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-3.5 xs:w-4 h-3.5 xs:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Approve
                  </span>
                </button>
                <button
                  onClick={() => setStatus("rejected")}
                  className="px-6 xs:px-7 md:px-8 py-2.5 xs:py-3 rounded-lg xs:rounded-xl border border-red-500/30 text-red-400 font-semibold text-xs xs:text-sm transition-all duration-300 hover:bg-red-500/10 hover:border-red-500/50 active:scale-95 touch-target"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-3.5 xs:w-4 h-3.5 xs:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Reject
                  </span>
                </button>
              </div>
            </div>
          )}

          {status === "approved" && (
            <div className="text-center space-y-3 xs:space-y-4 animate-scale-in">
              <div className="w-14 xs:w-16 md:w-20 h-14 xs:h-16 md:h-20 rounded-full bg-accent-green/10 flex items-center justify-center mx-auto">
                <svg className="w-7 xs:w-8 md:w-10 h-7 xs:h-8 md:h-10 text-accent-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg xs:text-xl md:text-2xl font-bold text-accent-green">Response Sent Successfully</h3>
              <p className="text-white/50 text-[11px] xs:text-xs md:text-sm">
                The AI-generated response has been sent to the customer. The entire process took less than 2 minutes.
              </p>
              <div className="inline-flex items-center gap-2 px-3 xs:px-4 py-1.5 xs:py-2 rounded-full bg-accent-green/10 text-accent-green text-[10px] xs:text-xs">
                <svg className="w-2.5 xs:w-3 h-2.5 xs:h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Completed in 2 minutes
              </div>
            </div>
          )}

          {status === "rejected" && (
            <div className="text-center space-y-3 xs:space-y-4 animate-scale-in">
              <div className="w-14 xs:w-16 md:w-20 h-14 xs:h-16 md:h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                <svg className="w-7 xs:w-8 md:w-10 h-7 xs:h-8 md:h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg xs:text-xl md:text-2xl font-bold text-red-400">Response Rejected</h3>
              <p className="text-white/50 text-[11px] xs:text-xs md:text-sm">
                The response has been flagged for manual review. A human will take over from here.
              </p>
              <button
                onClick={() => setStatus("pending")}
                className="px-4 xs:px-5 md:px-6 py-2 xs:py-2.5 rounded-lg xs:rounded-xl border border-white/10 text-white/60 text-xs xs:text-sm hover:bg-white/5 transition-all touch-target"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
