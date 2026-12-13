import type { ElfType } from "@/lib/schema";
import { ChaoticElf } from "./elves/ChaoticElf";
import { PracticalElf } from "./elves/PracticalElf";
import { SentimentalElf } from "./elves/SentimentalElf";

export function ElfAvatar({
  elf,
  className = "w-10 h-10",
  animateIdle = false,
}: {
  elf: ElfType;
  className?: string;
  animateIdle?: boolean;
}) {
  if (elf === "practical") {
    return <PracticalElf className={className} animateIdle={animateIdle} />;
  }
  if (elf === "sentimental") {
    return <SentimentalElf className={className} animateIdle={animateIdle} />;
  }
  return <ChaoticElf className={className} animateIdle={animateIdle} />;
}

export function SantaAvatar({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br from-[#c8102e] to-[#7f1d1d] border-2 border-[#f5c542] shadow-[0_0_24px_rgba(245,197,66,0.45)] ${className}`}
      aria-hidden="true"
    >
      <span className="text-3xl leading-none select-none">🎅</span>
    </div>
  );
}
