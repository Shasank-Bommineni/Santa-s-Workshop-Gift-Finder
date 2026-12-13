import { ELF_META } from "@/lib/elfConfig";
import type { DebateTurn, GiftOption } from "@/lib/schema";
import { ElfAvatar } from "./Avatars";

interface ElfBubbleProps {
  turn: DebateTurn;
  gifts: GiftOption[];
}

function renderChaoticText(text: string) {
  const tokens = text.split(/(\b[A-Z]{3,}!?\b)/g);
  return tokens.map((part, idx) => {
    if (/^[A-Z]{3,}!?$/.test(part)) {
      return (
        <span
          key={idx}
          className="inline-block font-extrabold text-[#f5c542] drop-shadow-[0_0_8px_rgba(245,197,66,0.65)]"
        >
          ✦{part}✦
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ElfBubble({ turn, gifts }: ElfBubbleProps) {
  const meta = ELF_META[turn.elf];
  const backedGift = turn.backsGiftId
    ? gifts.find((g) => g.id === turn.backsGiftId)
    : null;

  return (
    <div className="animate-bubble-enter flex items-start gap-3">
      <div className="shrink-0 pt-0.5">
        <ElfAvatar elf={turn.elf} className="w-10 h-10 sm:w-11 sm:h-11" />
      </div>

      <div
        className={`flex-1 rounded-2xl rounded-tl-sm border px-4 py-3 shadow-md ${meta.bubbleClasses}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <span className={`text-sm font-bold ${meta.nameClasses}`}>
              {meta.name}
            </span>
            <span className="text-[11px] text-slate-300/75 hidden sm:inline">
              • {meta.tagline}
            </span>
          </div>

          {backedGift && (
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${meta.badgeClasses}`}
            >
              Backs: {backedGift.name}
            </span>
          )}
        </div>

        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-100">
          {turn.elf === "chaotic" ? renderChaoticText(turn.text) : turn.text}
        </p>
      </div>
    </div>
  );
}
