import React from "react";

export default function ProjectLoading() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080807] px-6 py-10 text-white select-none md:px-48">
      <style>{`
        @keyframes shimmerGlow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes subtlePulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        .shimmer-box {
          position: relative;
          overflow: hidden;
          background-color: #121211;
          border: 1px solid #1f1f1d;
        }
        .shimmer-box::after {
          content: '';
          position: absolute;
          inset: 0;
          transform: translateX(-100%);
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.04) 30%,
            rgba(196, 93, 62, 0.08) 50%,
            rgba(255, 255, 255, 0.04) 70%,
            transparent 100%
          );
          animation: shimmerGlow 2.2s infinite ease-in-out;
        }
        .pulse-subtle {
          animation: subtlePulse 2s infinite ease-in-out;
        }
      `}</style>

      <div className="mb-12">
        <div className="shimmer-box flex h-7 w-24 items-center rounded-full px-3">
          <div className="h-2 w-12 rounded bg-white/10" />
        </div>
      </div>

      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="shimmer-box h-12 w-3/4 max-w-2xl rounded-2xl md:h-16" />
        <div className="flex gap-4">
          <div className="shimmer-box h-12 w-12 rounded-full md:h-14 md:w-14" />
          <div className="shimmer-box h-12 w-12 rounded-full md:h-14 md:w-14" />
        </div>
      </div>

      <div className="mb-8">
        <div className="pulse-subtle mb-3 h-4 w-28 rounded bg-[#1f1f1d]" />
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="shimmer-box h-7 w-24 rounded-full" />
          ))}
        </div>
      </div>

      <div className="mb-12">
        <div className="pulse-subtle mb-4 h-4 w-32 rounded bg-[#1f1f1d]" />
        <div className="max-w-4xl space-y-3">
          <div className="shimmer-box h-4 w-full rounded-md" />
          <div className="shimmer-box h-4 w-11/12 rounded-md" />
          <div className="shimmer-box h-4 w-4/5 rounded-md" />
        </div>
      </div>

      <div className="mb-16 flex flex-col gap-12">
        <div className="shimmer-box flex aspect-[16/10] max-h-[750px] w-full flex-col items-center justify-center gap-3 rounded-2xl">
          <div className="pulse-subtle h-3 w-3 rounded-full bg-[#C45D3E] shadow-[0_0_12px_rgba(196,93,62,0.6)]" />
          <span className="font-mono text-[11px] tracking-[0.25em] text-white/40 uppercase">
            Loading Project Media
          </span>
        </div>
      </div>
    </section>
  );
}
