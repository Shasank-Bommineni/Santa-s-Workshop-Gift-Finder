import { ChaoticElf } from "./ChaoticElf";
import { PracticalElf } from "./PracticalElf";
import { SentimentalElf } from "./SentimentalElf";

export function ElfHeroRow() {
  return (
    <section
      aria-label="Meet the Workshop Elves"
      className="mb-3.5 grid grid-cols-3 gap-3 sm:gap-5 max-w-md mx-auto"
    >
      <div
        className="animate-elf-bob flex flex-col items-center text-center"
        style={{ "--bob-duration": "3.1s", "--bob-delay": "0s" } as React.CSSProperties}
      >
        <div className="rounded-full p-1 bg-sky-500/15 shadow-[0_0_20px_rgba(56,189,248,0.28)]">
          <PracticalElf className="w-13 h-13 sm:w-16 sm:h-16" animateIdle />
        </div>
        <span className="mt-1 text-xs sm:text-sm font-bold text-sky-300">
          Practical
        </span>
      </div>

      <div
        className="animate-elf-bob flex flex-col items-center text-center"
        style={{ "--bob-duration": "3.5s", "--bob-delay": "0.5s" } as React.CSSProperties}
      >
        <div className="rounded-full p-1 bg-pink-500/15 shadow-[0_0_20px_rgba(244,114,182,0.28)]">
          <SentimentalElf className="w-13 h-13 sm:w-16 sm:h-16" animateIdle />
        </div>
        <span className="mt-1 text-xs sm:text-sm font-bold text-pink-300">
          Sentimental
        </span>
      </div>

      <div
        className="animate-elf-bob flex flex-col items-center text-center"
        style={{ "--bob-duration": "2.8s", "--bob-delay": "1s" } as React.CSSProperties}
      >
        <div className="rounded-full p-1 bg-orange-500/15 shadow-[0_0_20px_rgba(251,146,60,0.28)]">
          <ChaoticElf className="w-13 h-13 sm:w-16 sm:h-16" animateIdle />
        </div>
        <span className="mt-1 text-xs sm:text-sm font-bold text-orange-300">
          Chaotic
        </span>
      </div>
    </section>
  );
}
