"use client";

import { useEffect, useState } from "react";
import { formatPrice, getGiftSearchUrl } from "@/lib/elfConfig";
import { ChristmasLights } from "./ChristmasLights";

export interface SavedGiftItem {
  id: string;
  recipientName: string;
  giftName: string;
  approxPrice: number;
  currency: string;
  reason: string;
  isSantasPick?: boolean;
  savedAt: string;
}

interface SavedListProps {
  items: SavedGiftItem[];
  onDelete: (id: string) => void;
}

export function SavedList({ items, onDelete }: SavedListProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const grouped = items.reduce<Record<string, SavedGiftItem[]>>((acc, item) => {
    const key = item.recipientName;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const recipientNames = Object.keys(grouped);

  return (
    <>
      {/* Floating Gift-Icon Button */}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="saved-gift-drawer"
        aria-label={`Open saved gift list (${items.length} saved)`}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[#f5c542]/70 bg-gradient-to-r from-[#c8102e] to-[#9b0b22] px-4 py-3 text-sm font-bold text-white shadow-[0_8px_28px_rgba(200,16,46,0.45)] hover:border-[#f5c542] hover:scale-105 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
      >
        <span className="text-lg leading-none" aria-hidden="true">
          🎁
        </span>
        <span className="hidden sm:inline">Gift List</span>
        <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#f5c542] px-1.5 text-xs font-extrabold text-[#0a1128] tabular-nums">
          {items.length}
        </span>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 transition-opacity"
        />
      )}

      {/* Slide-in Drawer from the right */}
      <aside
        id="saved-gift-drawer"
        aria-label="Saved gift list"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md border-l border-[#f5c542]/30 bg-gradient-to-b from-[#14213d] via-[#0d1734] to-[#0a1128] shadow-[-16px_0_48px_rgba(0,0,0,0.65)] will-change-transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        {/* Festive Top String Lights & Header */}
        <div className="relative overflow-hidden border-b border-[#f5c542]/20 bg-gradient-to-r from-[#c8102e]/25 via-[#165b33]/20 to-[#0a1128] px-5 pt-7 pb-4 sm:px-6">
          <ChristmasLights
            count={10}
            className="absolute top-0 left-0 right-0"
          />

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#f5c542]/50 bg-[#c8102e]/30 text-2xl shadow-inner">
                🎁
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-festive text-2xl sm:text-3xl font-bold text-white tracking-wide">
                    Santa&apos;s Gift Bag
                  </h2>
                  <span className="rounded-full bg-[#f5c542] px-2.5 py-0.5 text-xs font-extrabold text-[#0a1128] tabular-nums">
                    {items.length}
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  {recipientNames.length === 0
                    ? "Ready for your first pick"
                    : `${items.length} ${items.length === 1 ? "gift" : "gifts"} for ${recipientNames.length} ${recipientNames.length === 1 ? "person" : "people"}`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close saved gift list"
              className="min-h-[40px] min-w-[40px] rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:border-[#f5c542]/60 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Gift List Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[#f5c542]/30 bg-white/[0.03] p-8 text-center">
              <p className="text-4xl mb-3" aria-hidden="true">
                🎄
              </p>
              <h3 className="text-base font-semibold text-white">
                Your gift bag is empty
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                After the elves debate and Santa makes his pick, click{" "}
                <span className="text-[#f5c542] font-semibold">
                  Save to gift list
                </span>{" "}
                to tuck it in here.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {recipientNames.map((recipient) => {
                const groupItems = grouped[recipient];
                const currencies = new Set(groupItems.map((i) => i.currency));
                const subtotal =
                  currencies.size === 1
                    ? formatPrice(
                        groupItems.reduce((sum, i) => sum + i.approxPrice, 0),
                        groupItems[0].currency
                      )
                    : null;

                return (
                  <div key={recipient} className="space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-block h-2 w-2 rounded-full bg-[#f5c542]"
                          aria-hidden="true"
                        />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#f5c542]">
                          For {recipient}
                        </h3>
                      </div>
                      {subtotal && (
                        <span className="text-xs font-semibold text-emerald-300/90 tabular-nums">
                          Total: {subtotal}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-3">
                      {groupItems.map((item) => (
                        <li
                          key={item.id}
                          className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-4 shadow-md transition-colors hover:border-[#f5c542]/45"
                        >
                          {/* Cranberry & Gold ribbon edge */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#c8102e] via-[#f5c542] to-[#165b33]"
                          />

                          <div className="pl-2 flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm font-bold text-white leading-snug">
                                  {item.giftName}
                                </span>
                                <span className="rounded-full bg-[#165b33]/70 border border-emerald-400/35 px-2.5 py-0.5 text-xs font-bold text-emerald-200 tabular-nums">
                                  {formatPrice(item.approxPrice, item.currency)}
                                </span>
                              </div>

                              <p className="mt-2 text-xs italic leading-relaxed text-slate-300">
                                &ldquo;{item.reason}&rdquo;
                              </p>

                              <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                                {item.isSantasPick ? (
                                  <span className="font-semibold text-[#f5c542]">
                                    ★ Santa&apos;s Pick
                                  </span>
                                ) : (
                                  <span>Saved Option</span>
                                )}
                                <div className="flex items-center gap-1.5">
                                  <a
                                    href={getGiftSearchUrl(item.giftName)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Search online for ${item.giftName}`}
                                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-[#f5c542]/60 hover:text-[#f5c542] transition-colors"
                                  >
                                    Search ↗
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() => onDelete(item.id)}
                                    aria-label={`Delete ${item.giftName} for ${recipient}`}
                                    className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:border-[#c8102e]/60 hover:bg-[#c8102e]/20 hover:text-rose-200 transition-colors cursor-pointer"
                                  >
                                    Remove
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Festive Footer */}
        <div className="border-t border-white/10 bg-[#0a1128]/80 px-5 py-3 text-center text-xs text-slate-400">
          Saved in browser
        </div>
      </aside>
    </>
  );
}
