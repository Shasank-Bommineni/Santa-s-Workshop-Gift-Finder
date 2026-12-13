import { ELF_META } from "@/lib/elfConfig";
import type { ElfType } from "@/lib/schema";
import { ElfAvatar } from "./Avatars";

const SEATS: ElfType[] = ["practical", "sentimental", "chaotic"];

interface CouncilTableProps {
  activeElf: ElfType | null;
  isTyping: boolean;
  isVerdict: boolean;
}

export function CouncilTable({
  activeElf,
  isTyping,
  isVerdict,
}: CouncilTableProps) {
  return (
    <section
      aria-label="Elf council table"
      className="glass-card p-4 sm:p-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-center">
        {SEATS.map((elf) => {
          const meta = ELF_META[elf];
          const isSpeaking = !isVerdict && activeElf === elf;
          const isDimmed = !isVerdict && activeElf !== null && activeElf !== elf;

          return (
            <div
              key={elf}
              className={`relative flex sm:flex-col items-center gap-3 sm:gap-2 rounded-xl p-2.5 transition-all duration-300 ${
                isSpeaking
                  ? `scale-[1.03] sm:scale-110 bg-white/10 ring-2 ${meta.ringClasses} shadow-lg`
                  : isDimmed
                  ? "opacity-60"
                  : "opacity-95"
              }`}
            >
              <div className="relative shrink-0">
                <ElfAvatar elf={elf} className="w-12 h-12 sm:w-14 sm:h-14" />
                {isSpeaking && isTyping && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="absolute -top-2 -right-3 flex items-center gap-1 rounded-full border border-white/20 bg-[#0a1128] px-2 py-1 shadow-md"
                  >
                    <span className="sr-only">{meta.name} is typing</span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${meta.dotColor} animate-typing-dot`}
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${meta.dotColor} animate-typing-dot`}
                      style={{ animationDelay: "180ms" }}
                    />
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${meta.dotColor} animate-typing-dot`}
                      style={{ animationDelay: "360ms" }}
                    />
                  </div>
                )}
              </div>

              <div className="text-left sm:text-center min-w-0">
                <p className={`text-xs sm:text-sm font-bold ${meta.nameClasses}`}>
                  {meta.name}
                </p>
                <p className="text-[11px] text-slate-300/80 truncate">
                  {isSpeaking && isTyping
                    ? "Typing..."
                    : isSpeaking
                    ? "Speaking"
                    : meta.tagline}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
