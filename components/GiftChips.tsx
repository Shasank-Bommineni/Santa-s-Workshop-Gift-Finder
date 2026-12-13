import { ELF_META, formatPrice, getGiftSearchUrl } from "@/lib/elfConfig";
import type { ElfType, GiftOption } from "@/lib/schema";

interface GiftChipsProps {
  gifts: GiftOption[];
  currency: string;
  activeGiftId: string | null;
  activeElf: ElfType | null;
  backedByMap: Record<string, ElfType[]>;
  winningGiftId: string | null;
  savedGiftNames?: ReadonlySet<string>;
  onSaveGift?: (gift: GiftOption) => void;
}

export function GiftChips({
  gifts,
  currency,
  activeGiftId,
  activeElf,
  backedByMap,
  winningGiftId,
  savedGiftNames,
  onSaveGift,
}: GiftChipsProps) {
  return (
    <section aria-label="Gift candidates">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3">
        {gifts.map((gift) => {
          const isWinner = winningGiftId === gift.id;
          const isHighlighted = !isWinner && activeGiftId === gift.id;
          const elfMeta = activeElf ? ELF_META[activeElf] : null;
          const backers = backedByMap[gift.id] ?? [];
          const isSaved = savedGiftNames?.has(gift.name.toLowerCase()) ?? false;

          let cardStyle =
            "border-white/15 bg-white/[0.06] hover:border-white/25";
          if (isWinner) {
            cardStyle =
              "border-[#f5c542] bg-[#f5c542]/15 ring-2 ring-[#f5c542]/60 shadow-[0_0_28px_rgba(245,197,66,0.28)] -translate-y-1.5";
          } else if (isHighlighted && elfMeta) {
            cardStyle = `${elfMeta.ringClasses} bg-white/10 ring-2 shadow-xl -translate-y-1.5`;
          }

          return (
            <div
              key={gift.id}
              className={`relative flex flex-col rounded-2xl border bg-[#0f1b38]/85 p-4 pt-6 transition-all duration-300 ${cardStyle}`}
            >
              {/* Hanging string & tag hole */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center"
              >
                <span className="h-3 w-[2px] bg-[#f5c542]/60" />
                <span className="h-3 w-3 rounded-full border-2 border-[#f5c542]/70 bg-[#0a1128]" />
              </div>

              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-mono text-slate-300">
                  {gift.id.toUpperCase()}
                </span>
                <span className="text-sm font-bold text-emerald-300 tabular-nums">
                  {formatPrice(gift.approxPrice, currency)}
                </span>
              </div>

              <h3 className="mt-2 text-sm font-bold text-white leading-snug">
                {gift.name}
              </h3>

              <p className="mt-1 text-xs text-slate-300/90 leading-relaxed flex-1">
                {gift.whyItFits}
              </p>

              {/* Stacked elf badges */}
              {(backers.length > 0 || isWinner) && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {isWinner && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f5c542]/25 border border-[#f5c542]/60 px-2.5 py-0.5 text-[11px] font-bold text-[#f5c542]">
                      ★ Santa&apos;s Pick
                    </span>
                  )}
                  {backers.map((elf) => {
                    const meta = ELF_META[elf];
                    return (
                      <span
                        key={elf}
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${meta.badgeClasses}`}
                      >
                        {meta.name.replace(" Elf", "")}
                      </span>
                    );
                  })}
                </div>
              )}

              {/* Add to gift list & Shop Online for verdict stage */}
              {onSaveGift && (
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isSaved}
                    onClick={() => onSaveGift(gift)}
                    className={`min-h-[36px] flex-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542] ${
                      isSaved
                        ? "border-emerald-400/50 bg-[#165b33] text-emerald-100 cursor-default"
                        : "border-white/20 bg-white/5 text-slate-200 hover:-translate-y-[1px] hover:border-[#f5c542]/70 hover:bg-[#f5c542]/15 hover:text-[#f5c542]"
                    }`}
                  >
                    {isSaved ? "✓ Saved" : "+ Add to list"}
                  </button>
                  <a
                    href={getGiftSearchUrl(gift.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Search online for ${gift.name}`}
                    className="min-h-[36px] inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:-translate-y-[1px] hover:border-white/35 hover:text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
                  >
                    Search ↗
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-right text-[11px] text-slate-400">
        * Estimated prices — availability and pricing may vary by retailer.
      </p>
    </section>
  );
}
