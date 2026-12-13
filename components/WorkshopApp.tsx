"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ChristmasLights } from "@/components/ChristmasLights";
import { CouncilTable } from "@/components/CouncilTable";
import { ElfBubble } from "@/components/ElfBubble";
import { ElfHeroRow } from "@/components/elves/ElfHeroRow";
import { GiftChips } from "@/components/GiftChips";
import { GiftForm } from "@/components/GiftForm";
import { LoadingCouncil } from "@/components/LoadingCouncil";
import { SantaVerdict } from "@/components/SantaVerdict";
import { SavedList, type SavedGiftItem } from "@/components/SavedList";
import { SnowBackground } from "@/components/SnowBackground";
import { WorkshopBackdrop } from "@/components/WorkshopBackdrop";
import { DEMO_RECIPIENT, FALLBACK_RESPONSE } from "@/lib/fallback";
import type {
  ElfType,
  GiftFinderResponse,
  GiftOption,
  GiftRequest,
} from "@/lib/schema";

type Stage = "form" | "loading" | "debate" | "verdict";

const STORAGE_KEY = "santas-workshop-saved-gifts-v1";
const STORAGE_EVENT = "santas-workshop-storage-change";
const EMPTY_SAVED: SavedGiftItem[] = [];

let cachedRaw: string | null = null;
let cachedItems: SavedGiftItem[] = EMPTY_SAVED;

function getSavedGiftsSnapshot(): SavedGiftItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_SAVED;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? parsed : EMPTY_SAVED;
    return cachedItems;
  } catch {
    return EMPTY_SAVED;
  }
}

function getServerSnapshot(): SavedGiftItem[] {
  return EMPTY_SAVED;
}

function subscribeToSavedGifts(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(STORAGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(STORAGE_EVENT, onChange);
  };
}

function persistSavedGifts(items: SavedGiftItem[]) {
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedItems = items;
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

interface WorkshopAppProps {
  initialDemo?: boolean;
}

export function WorkshopApp({ initialDemo = false }: WorkshopAppProps) {
  const [stage, setStage] = useState<Stage>(initialDemo ? "debate" : "form");
  const [currentRequest, setCurrentRequest] = useState<GiftRequest | null>(
    initialDemo
      ? {
          name: DEMO_RECIPIENT.name,
          interests: [...DEMO_RECIPIENT.interests],
          budget: DEMO_RECIPIENT.budget,
          currency: DEMO_RECIPIENT.currency,
          relationship: DEMO_RECIPIENT.relationship,
        }
      : null
  );
  const [excludedGiftNames, setExcludedGiftNames] = useState<string[]>(
    initialDemo ? FALLBACK_RESPONSE.gifts.map((g) => g.name) : []
  );
  const [result, setResult] = useState<GiftFinderResponse | null>(
    initialDemo ? FALLBACK_RESPONSE : null
  );
  const [visibleTurns, setVisibleTurns] = useState(0);
  const [isTyping, setIsTyping] = useState(initialDemo);
  const [friendlyBanner, setFriendlyBanner] = useState<string | null>(null);

  const savedGifts = useSyncExternalStore(
    subscribeToSavedGifts,
    getSavedGiftsSnapshot,
    getServerSnapshot
  );

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Staged debate reveal + 1s pause before verdict
  useEffect(() => {
    if (stage !== "debate" || !result) return;

    if (visibleTurns < result.debate.length) {
      if (isTyping) {
        const timer = window.setTimeout(() => {
          setIsTyping(false);
          setVisibleTurns((prev) => prev + 1);
        }, 700);
        return () => window.clearTimeout(timer);
      } else {
        const timer = window.setTimeout(() => {
          setIsTyping(true);
        }, 700);
        return () => window.clearTimeout(timer);
      }
    }

    const verdictTimer = window.setTimeout(() => {
      setIsTyping(false);
      setStage("verdict");
    }, 1000);
    return () => window.clearTimeout(verdictTimer);
  }, [stage, result, visibleTurns, isTyping]);

  // Smoothly keep latest chat turn in view during reveal
  useEffect(() => {
    if (stage === "debate" && (visibleTurns > 0 || isTyping)) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [stage, visibleTurns, isTyping]);

  async function fetchGifts(req: GiftRequest, exclude: string[]) {
    setStage("loading");
    setFriendlyBanner(null);

    try {
      const response = await fetch("/api/gifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...req,
          excludeGifts: exclude.length > 0 ? exclude : undefined,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        setFriendlyBanner(
          errData?.error ??
            "The workshop hit a snowdrift, so we pulled our favorite backup picks!"
        );
        if (response.status === 400) {
          setStage("form");
          return;
        }
        startDebate(FALLBACK_RESPONSE, exclude);
        return;
      }

      const data: GiftFinderResponse = await response.json();
      startDebate(data, exclude);
    } catch {
      setFriendlyBanner(
        "The workshop sleigh lost signal for a moment, so we're showing our favorite backup picks!"
      );
      startDebate(FALLBACK_RESPONSE, exclude);
    }
  }

  function startDebate(data: GiftFinderResponse, priorExclusions: string[]) {
    setResult(data);
    setExcludedGiftNames(
      Array.from(new Set([...priorExclusions, ...data.gifts.map((g) => g.name)]))
    );
    setVisibleTurns(0);
    setIsTyping(true);
    setStage("debate");
  }

  function handleFormSubmit(req: GiftRequest) {
    setCurrentRequest(req);
    setExcludedGiftNames([]);
    fetchGifts(req, []);
  }

  function handleAskAgain() {
    if (!currentRequest) return;
    fetchGifts(currentRequest, excludedGiftNames);
  }

  function handleSkipAnimation() {
    if (!result) return;
    setIsTyping(false);
    setVisibleTurns(result.debate.length);
    setStage("verdict");
  }

  function handleNewRecipient() {
    setStage("form");
    setResult(null);
    setVisibleTurns(0);
    setIsTyping(false);
    setExcludedGiftNames([]);
    setFriendlyBanner(null);
  }

  function handleSaveGift(giftToSave?: GiftOption) {
    if (!result || !currentRequest) return;
    const targetGift =
      giftToSave ??
      result.gifts.find((g) => g.id === result.santa.pickGiftId);
    if (!targetGift) return;

    const alreadySaved = savedGifts.some(
      (item) =>
        item.recipientName.toLowerCase() === currentRequest.name.toLowerCase() &&
        item.giftName.toLowerCase() === targetGift.name.toLowerCase()
    );
    if (alreadySaved) return;

    const isSantasPick = targetGift.id === result.santa.pickGiftId;
    const newItem: SavedGiftItem = {
      id: `${Date.now()}-${targetGift.id}`,
      recipientName: currentRequest.name,
      giftName: targetGift.name,
      approxPrice: targetGift.approxPrice,
      currency: currentRequest.currency,
      reason: isSantasPick ? result.santa.reason : targetGift.whyItFits,
      isSantasPick,
      savedAt: new Date().toISOString(),
    };

    persistSavedGifts([newItem, ...savedGifts]);
  }

  function handleDeleteSaved(id: string) {
    persistSavedGifts(savedGifts.filter((item) => item.id !== id));
  }

  const revealedDebate = useMemo(
    () => (result ? result.debate.slice(0, visibleTurns) : []),
    [result, visibleTurns]
  );

  const backedByMap = useMemo(() => {
    const map: Record<string, ElfType[]> = {};
    for (const turn of revealedDebate) {
      if (!turn.backsGiftId) continue;
      if (!map[turn.backsGiftId]) map[turn.backsGiftId] = [];
      if (!map[turn.backsGiftId].includes(turn.elf)) {
        map[turn.backsGiftId].push(turn.elf);
      }
    }
    return map;
  }, [revealedDebate]);

  const latestTurn =
    revealedDebate.length > 0
      ? revealedDebate[revealedDebate.length - 1]
      : null;

  const typingElf =
    stage === "debate" &&
    isTyping &&
    result &&
    visibleTurns < result.debate.length
      ? result.debate[visibleTurns].elf
      : null;

  const activeSeatElf: ElfType | null = typingElf ?? latestTurn?.elf ?? null;
  const isChaoticTurn =
    stage === "debate" && !isTyping && latestTurn?.elf === "chaotic";

  const winningGift =
    result?.gifts.find((g) => g.id === result.santa.pickGiftId) ??
    result?.gifts[0] ??
    null;

  const savedGiftNamesForRecipient = useMemo(() => {
    if (!currentRequest) return new Set<string>();
    const recipientLower = currentRequest.name.toLowerCase();
    return new Set(
      savedGifts
        .filter((item) => item.recipientName.toLowerCase() === recipientLower)
        .map((item) => item.giftName.toLowerCase())
    );
  }, [savedGifts, currentRequest]);

  return (
    <div
      className={`relative min-h-screen flex flex-col ${
        isChaoticTurn ? "animate-chaotic-shake" : ""
      }`}
    >
      <SnowBackground />
      <WorkshopBackdrop />

      {/* Top twinkling string lights */}
      <div className="relative z-20">
        <ChristmasLights count={22} />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 pt-2 pb-12 sm:px-6 sm:pt-3">
        {/* Header */}
        <header className="text-center mb-3.5">
          <h1 className="font-festive text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide drop-shadow-[0_2px_12px_rgba(245,197,66,0.25)]">
            Santa&apos;s Workshop Gift Finder
          </h1>
        </header>

        {friendlyBanner && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-[#f5c542]/40 bg-[#f5c542]/10 px-4 py-3 text-sm text-amber-100 text-center"
          >
            {friendlyBanner}
          </div>
        )}

        {/* STAGE: FORM */}
        {stage === "form" && (
          <div className="animate-stage-enter">
            <ElfHeroRow />
            <GiftForm
              initialValues={currentRequest ?? undefined}
              onSubmit={handleFormSubmit}
            />
          </div>
        )}

        {/* STAGE: LOADING */}
        {stage === "loading" && <LoadingCouncil />}

        {/* STAGE: DEBATE & VERDICT */}
        {(stage === "debate" || stage === "verdict") && result && (
          <div className="animate-stage-enter space-y-6">
            {/* Summary Bar */}
            <div className="glass-card flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-100 font-medium">
                  {result.recipientSummary}
                </p>
                {result.fromFallback && (
                  <p className="mt-0.5 text-xs text-[#f5c542]">
                    Workshop Express Mode — showing our elves&apos; curated demo
                    picks
                  </p>
                )}
              </div>

              {stage === "debate" && (
                <button
                  type="button"
                  onClick={handleSkipAnimation}
                  className="shrink-0 rounded-full border border-[#f5c542]/50 bg-[#f5c542]/15 px-3.5 py-1.5 text-xs font-bold text-[#f5c542] hover:bg-[#f5c542]/25 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
                >
                  Skip animation →
                </button>
              )}
            </div>

            {/* 4 Paper Gift-Tag Candidate Cards */}
            <GiftChips
              gifts={result.gifts}
              currency={currentRequest?.currency ?? "USD"}
              activeGiftId={
                stage === "debate" ? (latestTurn?.backsGiftId ?? null) : null
              }
              activeElf={stage === "debate" ? (latestTurn?.elf ?? null) : null}
              backedByMap={backedByMap}
              winningGiftId={
                stage === "verdict" ? result.santa.pickGiftId : null
              }
              savedGiftNames={savedGiftNamesForRecipient}
              onSaveGift={stage === "verdict" ? handleSaveGift : undefined}
            />

            {/* Council Table Seats */}
            <CouncilTable
              activeElf={activeSeatElf}
              isTyping={isTyping}
              isVerdict={stage === "verdict"}
            />

            {/* Staged Elf Debate Transcript */}
            <section
              aria-label="Elf debate transcript"
              aria-live="polite"
              className="glass-card p-4 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Council Transcript
                </h2>
                <span className="text-xs text-slate-400 tabular-nums">
                  {revealedDebate.length} / {result.debate.length} turns
                </span>
              </div>

              <div className="space-y-3.5">
                {revealedDebate.map((turn, idx) => (
                  <ElfBubble
                    key={`${turn.elf}-${idx}`}
                    turn={turn}
                    gifts={result.gifts}
                  />
                ))}

                {stage === "debate" &&
                  !typingElf &&
                  visibleTurns === result.debate.length && (
                    <p
                      role="status"
                      className="text-center text-xs font-semibold text-[#f5c542] py-1"
                    >
                      Santa is reviewing the elves&apos; arguments...
                    </p>
                  )}

                <div ref={chatEndRef} />
              </div>
            </section>

            {/* Santa's Final Verdict */}
            {stage === "verdict" && winningGift && (
              <SantaVerdict
                santa={result.santa}
                winningGift={winningGift}
                currency={currentRequest?.currency ?? "USD"}
                isSaved={savedGiftNamesForRecipient.has(
                  winningGift.name.toLowerCase()
                )}
                onAskAgain={handleAskAgain}
                onSaveGift={() => handleSaveGift(winningGift)}
                onNewRecipient={handleNewRecipient}
              />
            )}
          </div>
        )}
      </main>

      {/* Slide-in Saved Gift List Drawer */}
      <SavedList items={savedGifts} onDelete={handleDeleteSaved} />
    </div>
  );
}
