import { ELF_META } from "@/lib/elfConfig";
import type { ElfType } from "@/lib/schema";
import { ElfAvatar } from "./Avatars";

interface TypingIndicatorProps {
  elf: ElfType;
}

export function TypingIndicator({ elf }: TypingIndicatorProps) {
  const meta = ELF_META[elf];

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 text-sm text-slate-300"
    >
      <ElfAvatar elf={elf} className="w-9 h-9 opacity-90" />
      <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/70 px-3.5 py-2">
        <span className={`font-medium ${meta.nameClasses}`}>
          {meta.name} is typing
        </span>
        <span className="inline-flex items-center gap-1" aria-hidden="true">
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
        </span>
      </div>
    </div>
  );
}
