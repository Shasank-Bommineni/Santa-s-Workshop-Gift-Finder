"use client";

import { useEffect, useState } from "react";
import { ChaoticElf } from "./elves/ChaoticElf";
import { PracticalElf } from "./elves/PracticalElf";
import { SentimentalElf } from "./elves/SentimentalElf";

const STATUS_LINES = [
  "The Practical Elf is reading price tags...",
  "The Sentimental Elf is already crying...",
  "The Chaotic Elf has been removed from the budget meeting.",
  "Santa is checking the Naughty/Nice spreadsheet...",
];

export function LoadingCouncil() {
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLineIndex((prev) => (prev + 1) % STATUS_LINES.length);
    }, 2000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      aria-live="polite"
      className="glass-card animate-stage-enter p-8 sm:p-10 text-center"
    >
      {/* Elves huddled around the council table */}
      <div className="mx-auto max-w-sm mb-6">
        <div className="flex items-end justify-center gap-4 sm:gap-6">
          <div
            className="animate-elf-bob"
            style={{ "--bob-duration": "2.4s", "--bob-delay": "0s" } as React.CSSProperties}
          >
            <PracticalElf className="w-14 h-14 sm:w-16 sm:h-16" />
          </div>
          <div
            className="animate-elf-bob"
            style={{ "--bob-duration": "2.6s", "--bob-delay": "0.35s" } as React.CSSProperties}
          >
            <SentimentalElf className="w-16 h-16 sm:w-20 sm:h-20" />
          </div>
          <div
            className="animate-elf-bob"
            style={{ "--bob-duration": "2.2s", "--bob-delay": "0.7s" } as React.CSSProperties}
          >
            <ChaoticElf className="w-14 h-14 sm:w-16 sm:h-16" />
          </div>
        </div>
        {/* Wooden council table edge */}
        <div className="mx-auto mt-1 h-3 w-56 sm:w-64 rounded-full bg-gradient-to-r from-amber-900/60 via-amber-700/80 to-amber-900/60 border border-[#f5c542]/30 shadow-md" />
      </div>

      <h2 className="text-lg sm:text-xl font-bold text-white">
        The elves are gathering around the table...
      </h2>

      <p
        key={lineIndex}
        className="mt-2 text-sm sm:text-base text-[#f5c542] font-medium min-h-[24px] animate-stage-enter"
      >
        {STATUS_LINES[lineIndex]}
      </p>
    </section>
  );
}
