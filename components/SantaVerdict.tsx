"use client";

import confetti from "canvas-confetti";
import { useEffect, useState } from "react";
import { ELF_META, formatPrice, getGiftSearchUrl } from "@/lib/elfConfig";
import type { ElfType, GiftOption, SantaVerdictData } from "@/lib/schema";
import { SantaAvatar } from "./Avatars";

const ALL_ELVES: ElfType[] = ["practical", "sentimental", "chaotic"];

interface SantaVerdictProps {
  santa: SantaVerdictData;
  winningGift: GiftOption;
  currency: string;
  isSaved: boolean;
  onAskAgain: () => void;
  onSaveGift: () => void;
  onNewRecipient: () => void;
}

export function SantaVerdict({
  santa,
  winningGift,
  currency,
  isSaved,
  onAskAgain,
  onSaveGift,
  onNewRecipient,
}: SantaVerdictProps) {
  const [copied, setCopied] = useState(false);
  const [boxPhase, setBoxPhase] = useState<"shaking" | "popping" | "revealed">(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return "revealed";
      }
      return "shaking";
    }
  );

  useEffect(() => {
    if (boxPhase === "shaking") {
      const t = window.setTimeout(() => {
        setBoxPhase("popping");
        try {
          const colors = ["#f5c542", "#c8102e", "#165b33", "#f8fafc"];
          confetti({
            particleCount: 75,
            spread: 80,
            origin: { y: 0.62 },
            colors,
          });
          confetti({
            particleCount: 40,
            angle: 60,
            spread: 55,
            origin: { x: 0.15, y: 0.68 },
            colors,
          });
          confetti({
            particleCount: 40,
            angle: 120,
            spread: 55,
            origin: { x: 0.85, y: 0.68 },
            colors,
          });
        } catch {
          // Ignore confetti errors in restricted environments
        }
      }, 1000);
      return () => window.clearTimeout(t);
    }

    if (boxPhase === "popping") {
      const t = window.setTimeout(() => {
        setBoxPhase("revealed");
      }, 450);
      return () => window.clearTimeout(t);
    }
  }, [boxPhase]);

  const sidedMeta = ELF_META[santa.elfHeSidedWith];
  const overruledElves = ALL_ELVES.filter((e) => e !== santa.elfHeSidedWith);

  async function handleCopyPick() {
    const summary = `Santa's Pick: ${winningGift.name} (est. ${formatPrice(winningGift.approxPrice, currency)})\n"${santa.reason}"\nSearch: ${getGiftSearchUrl(winningGift.name)}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  }

  if (boxPhase !== "revealed") {
    return (
      <section
        aria-label="Unwrapping Santa's Pick"
        className="glass-card relative overflow-hidden p-10 flex flex-col items-center justify-center text-center"
      >
        {/* Golden light burst when lid pops */}
        {boxPhase === "popping" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-radial from-[#f5c542]/35 via-transparent to-transparent"
          />
        )}

        <div
          className={`relative w-28 h-28 flex flex-col items-center justify-end ${
            boxPhase === "shaking" ? "animate-gift-shake" : ""
          }`}
        >
          {/* Ambient glow under box */}
          <div
            aria-hidden="true"
            className="absolute -bottom-2 h-4 w-24 rounded-full bg-[#f5c542]/30 blur-md"
          />

          {/* Gift Box Lid + Bow */}
          <div
            className={`relative z-10 w-28 h-7 rounded-md bg-gradient-to-r from-[#c8102e] via-[#d91636] to-[#9b0b22] border-2 border-[#f5c542] flex items-center justify-center shadow-lg ${
              boxPhase === "popping" ? "animate-lid-pop" : ""
            }`}
          >
            {/* Gold Bow Loops */}
            <div className="absolute -top-3.5 flex items-center justify-center">
              <span className="h-3.5 w-4 rounded-full border-2 border-[#f5c542] bg-[#f5c542]/30 -rotate-12" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f5c542] -mx-1 z-10" />
              <span className="h-3.5 w-4 rounded-full border-2 border-[#f5c542] bg-[#f5c542]/30 rotate-12" />
            </div>
            <div className="h-full w-4 bg-[#f5c542]/90" />
          </div>

          {/* Gift Box Base */}
          <div className="w-24 h-18 rounded-b-lg bg-gradient-to-b from-[#b00d27] to-[#7f081b] border-2 border-t-0 border-[#f5c542] relative flex items-center justify-center shadow-2xl">
            <div className="absolute inset-y-0 w-4 bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#eab308]" />
          </div>
        </div>

        <p className="mt-5 text-sm font-semibold tracking-wide text-[#f5c542]">
          {boxPhase === "shaking"
            ? "Unwrapping Santa's final pick..."
            : "Here it is!"}
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label="Santa's Final Verdict"
      className="animate-verdict-slide relative rounded-2xl p-[2px] bg-gradient-to-br from-[#f5c542] via-[#c8102e] to-[#f5c542] shadow-[0_0_48px_rgba(245,197,66,0.28)]"
    >
      <div className="relative overflow-hidden rounded-[14px] bg-[#0d1734]/95 backdrop-blur-md p-5 sm:p-7">
        {/* Authentic Double-Bordered "APPROVED BY SANTA" Stamp */}
        <div
          aria-hidden="true"
          className="animate-stamp-slam hidden sm:flex pointer-events-none absolute top-4 right-5 flex-col items-center rounded-lg border-2 border-[#f5c542] bg-[#c8102e]/20 p-1 shadow-[0_0_20px_rgba(245,197,66,0.2)]"
        >
          <div className="rounded border border-dashed border-[#f5c542]/80 px-3 py-1 text-center">
            <span className="block text-[11px] font-black tracking-[0.18em] text-[#f5c542]">
              APPROVED BY SANTA
            </span>
            <span className="block text-[9px] font-bold tracking-[0.22em] text-amber-200/80">
              NORTH POLE OFFICIAL
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="shrink-0">
            <SantaAvatar className="w-16 h-16" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#f5c542]">
                Santa&apos;s Official Verdict
              </span>
              <span className="sm:hidden rounded border border-[#f5c542]/80 bg-[#c8102e]/20 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-[#f5c542]">
                APPROVED BY SANTA
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 pr-0 sm:pr-44">
              <h3 className="font-festive text-3xl sm:text-4xl font-bold text-white tracking-wide">
                {winningGift.name}
              </h3>
              <span className="text-xl font-extrabold text-emerald-300 tabular-nums">
                {formatPrice(winningGift.approxPrice, currency)}
              </span>
            </div>

            <p className="mt-2.5 text-sm sm:text-base italic leading-relaxed text-slate-100">
              &ldquo;{santa.reason}&rdquo;
            </p>

            <p className="mt-2 text-xs text-slate-300/90">
              Why it fits: {winningGift.whyItFits}
            </p>

            {/* Sided with vs Overruled */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${sidedMeta.badgeClasses}`}
              >
                ✓ Sided with {sidedMeta.name}
              </span>
              {overruledElves.map((elf) => (
                <span
                  key={elf}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-400"
                >
                  Overruled: {ELF_META[elf].name.replace(" Elf", "")}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onSaveGift}
            disabled={isSaved}
            className={`min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-150 hover:-translate-y-[1px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542] ${
              isSaved
                ? "border border-emerald-400/50 bg-[#165b33] text-emerald-100 cursor-default hover:translate-y-0"
                : "bg-[#f5c542] text-[#0a1128] hover:brightness-110 shadow-md shadow-[#f5c542]/25"
            }`}
          >
            {isSaved ? "✓ Saved to gift list" : "Save to gift list"}
          </button>

          <a
            href={getGiftSearchUrl(winningGift.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center rounded-xl border border-[#f5c542]/50 bg-[#f5c542]/10 px-4 py-2.5 text-sm font-semibold text-[#f5c542] hover:bg-[#f5c542]/20 hover:-translate-y-[1px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
          >
            Search online ↗
          </a>

          <button
            type="button"
            onClick={handleCopyPick}
            className="min-h-[44px] rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white hover:-translate-y-[1px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
          >
            {copied ? "✓ Copied!" : "Copy pick"}
          </button>

          <button
            type="button"
            onClick={onAskAgain}
            className="min-h-[44px] rounded-xl border border-[#c8102e]/60 bg-[#c8102e]/25 px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c8102e]/40 hover:-translate-y-[1px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
          >
            Ask the elves again
          </button>

          <button
            type="button"
            onClick={onNewRecipient}
            className="min-h-[44px] rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white hover:-translate-y-[1px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
          >
            New recipient
          </button>
        </div>
      </div>
    </section>
  );
}
