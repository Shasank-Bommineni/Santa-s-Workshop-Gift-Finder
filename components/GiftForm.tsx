"use client";

import { useRef, useState } from "react";
import type { Currency, GiftRequest } from "@/lib/schema";
import { ChristmasLights } from "./ChristmasLights";

const QUICK_INTERESTS = [
  "Gaming",
  "Cooking",
  "Fitness",
  "Books",
  "Music",
  "Tech",
  "Art",
  "Travel",
  "Pets",
  "Fashion",
];

const CURRENCIES: { code: Currency; label: string; symbol: string }[] = [
  { code: "USD", label: "USD ($)", symbol: "$" },
  { code: "INR", label: "INR (₹)", symbol: "₹" },
  { code: "EUR", label: "EUR (€)", symbol: "€" },
  { code: "GBP", label: "GBP (£)", symbol: "£" },
];

const BUDGET_PRESETS: Record<string, number[]> = {
  USD: [20, 40, 75, 150],
  INR: [500, 1500, 3000, 5000],
  EUR: [20, 40, 75, 150],
  GBP: [20, 40, 75, 150],
};

const RELATIONSHIPS = [
  { value: "", label: "Optional (any relationship)" },
  { value: "friend", label: "Friend" },
  { value: "parent", label: "Parent" },
  { value: "sibling", label: "Sibling" },
  { value: "partner", label: "Partner" },
  { value: "colleague", label: "Colleague" },
  { value: "teacher", label: "Teacher" },
];

interface GiftFormProps {
  initialValues?: Partial<GiftRequest>;
  onSubmit: (request: GiftRequest) => void;
  isSubmitting?: boolean;
}

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300"
    >
      <path
        d="M5.5 7.5L10 12L14.5 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GiftForm({
  initialValues,
  onSubmit,
  isSubmitting = false,
}: GiftFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [age, setAge] = useState(
    initialValues?.age !== undefined ? String(initialValues.age) : ""
  );
  const [interests, setInterests] = useState<string[]>(
    initialValues?.interests ?? []
  );
  const [poppedChip, setPoppedChip] = useState<string | null>(null);
  const [customInterest, setCustomInterest] = useState("");
  const [budget, setBudget] = useState(
    initialValues?.budget ? String(initialValues.budget) : "40"
  );
  const [currency, setCurrency] = useState(initialValues?.currency ?? "USD");
  const [relationship, setRelationship] = useState(
    initialValues?.relationship ?? ""
  );
  const [error, setError] = useState<string | null>(null);
  const [invalidField, setInvalidField] = useState<
    "name" | "age" | "interests" | "budget" | null
  >(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLInputElement>(null);
  const interestInputRef = useRef<HTMLInputElement>(null);
  const budgetRef = useRef<HTMLInputElement>(null);

  function toggleQuickInterest(topic: string) {
    setError(null);
    setInvalidField(null);
    setPoppedChip(topic);
    setInterests((prev) =>
      prev.some((i) => i.toLowerCase() === topic.toLowerCase())
        ? prev.filter((i) => i.toLowerCase() !== topic.toLowerCase())
        : [...prev, topic]
    );
  }

  function addCustomInterest() {
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    setError(null);
    setInvalidField(null);
    setInterests((prev) =>
      prev.some((i) => i.toLowerCase() === trimmed.toLowerCase())
        ? prev
        : [...prev, trimmed]
    );
    setCustomInterest("");
  }

  function handleCurrencyChange(nextCurrency: string) {
    setCurrency(nextCurrency);
    const presets = BUDGET_PRESETS[nextCurrency] ?? BUDGET_PRESETS.USD;
    const currentNum = Number(budget);
    const oldPresets = BUDGET_PRESETS[currency] ?? BUDGET_PRESETS.USD;
    if (oldPresets.includes(currentNum)) {
      const idx = oldPresets.indexOf(currentNum);
      setBudget(String(presets[idx] ?? presets[1]));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please enter the recipient's name.");
      setInvalidField("name");
      nameRef.current?.focus();
      return;
    }

    let parsedAge: number | undefined;
    if (age.trim() !== "") {
      const n = Number(age);
      if (!Number.isFinite(n) || n < 1 || n > 100) {
        setError("Please enter an age between 1 and 100.");
        setInvalidField("age");
        ageRef.current?.focus();
        return;
      }
      parsedAge = Math.round(n);
    }

    const pendingCustom = customInterest.trim();
    const finalInterests = pendingCustom
      ? Array.from(new Set([...interests, pendingCustom]))
      : interests;

    if (finalInterests.length === 0) {
      setError(
        "Please pick or type at least one interest so the elves know what they love."
      );
      setInvalidField("interests");
      interestInputRef.current?.focus();
      return;
    }

    const numericBudget = Number(budget);
    if (!Number.isFinite(numericBudget) || numericBudget <= 0) {
      setError(
        "Please enter a budget greater than 0—even elves need a real budget!"
      );
      setInvalidField("budget");
      budgetRef.current?.focus();
      return;
    }

    setError(null);
    setInvalidField(null);
    onSubmit({
      name: trimmedName,
      age: parsedAge,
      interests: finalInterests,
      budget: numericBudget,
      currency,
      relationship: relationship || undefined,
    });
  }

  const customAddedInterests = interests.filter(
    (item) =>
      !QUICK_INTERESTS.some((q) => q.toLowerCase() === item.toLowerCase())
  );

  const presets = BUDGET_PRESETS[currency] ?? BUDGET_PRESETS.USD;
  const currencySymbol =
    CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  return (
    <form
      data-snow-ledge="true"
      onSubmit={handleSubmit}
      aria-label="Gift Finder Form"
      noValidate
      className="glass-card relative overflow-hidden p-4 pt-6 sm:p-6 sm:pt-7 ring-1 ring-[#f5c542]/20 shadow-[0_0_45px_rgba(245,197,66,0.08)]"
    >
      {/* String lights along top edge of card */}
      <ChristmasLights count={14} className="absolute top-0 left-0 right-0" />

      {error && (
        <div
          role="alert"
          aria-live="polite"
          className="mb-3.5 rounded-xl border border-[#c8102e]/60 bg-[#c8102e]/20 px-4 py-2.5 text-sm text-rose-100"
        >
          {error}
        </div>
      )}

      <div className="space-y-3.5">
        {/* Recipient Name + Age */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="sm:col-span-2 flex flex-col gap-1">
            <label
              htmlFor="recipient-name"
              className="text-sm font-medium text-slate-300"
            >
              Recipient name{" "}
              <span className="text-[#f5c542]" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={nameRef}
              id="recipient-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (invalidField === "name") {
                  setInvalidField(null);
                  setError(null);
                }
              }}
              aria-invalid={invalidField === "name" ? "true" : undefined}
              placeholder="e.g. Maya"
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0a1128]/70 px-3.5 py-2 text-base text-white placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="recipient-age"
              className="text-sm font-medium text-slate-300"
            >
              Age (1–100)
            </label>
            <input
              ref={ageRef}
              id="recipient-age"
              name="age"
              type="number"
              min="1"
              max="100"
              step="1"
              inputMode="numeric"
              value={age}
              onChange={(e) => {
                setAge(e.target.value);
                if (invalidField === "age") {
                  setInvalidField(null);
                  setError(null);
                }
              }}
              aria-invalid={invalidField === "age" ? "true" : undefined}
              placeholder="e.g. 16"
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0a1128]/70 px-3.5 py-2 text-base text-white placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
            />
          </div>
        </div>

        {/* Interests */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-interest"
            className="text-sm font-medium text-slate-300"
          >
            Interests{" "}
            <span className="text-[#f5c542]" aria-hidden="true">
              *
            </span>
          </label>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Quick-add interests"
          >
            {QUICK_INTERESTS.map((label) => {
              const selected = interests.some(
                (i) => i.toLowerCase() === label.toLowerCase()
              );
              const isPopping = poppedChip === label;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleQuickInterest(label)}
                  onAnimationEnd={() => {
                    if (isPopping) setPoppedChip(null);
                  }}
                  className={`min-h-[36px] rounded-full border px-3 py-1 text-xs sm:text-sm font-medium transition-all duration-150 hover:-translate-y-[1px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542] ${
                    isPopping ? "animate-chip-pop" : ""
                  } ${
                    selected
                      ? "border-[#f5c542] bg-[#165b33] text-white shadow-[0_0_14px_rgba(22,91,51,0.75)] hover:shadow-[0_0_18px_rgba(245,197,66,0.4)]"
                      : "border-white/15 bg-white/5 text-slate-200 hover:border-white/35 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(255,255,255,0.12)]"
                  }`}
                >
                  {label}
                  {selected && (
                    <span className="ml-1.5 text-[#f5c542] font-bold">✓</span>
                  )}
                </button>
              );
            })}
          </div>

          {customAddedInterests.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {customAddedInterests.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c542]/60 bg-[#165b33]/80 px-3 py-1 text-xs font-medium text-white"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => toggleQuickInterest(item)}
                    aria-label={`Remove ${item}`}
                    className="text-[#f5c542] hover:text-white cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <input
              ref={interestInputRef}
              id="custom-interest"
              name="customInterest"
              type="text"
              value={customInterest}
              onChange={(e) => {
                setCustomInterest(e.target.value);
                if (invalidField === "interests") {
                  setInvalidField(null);
                  setError(null);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  addCustomInterest();
                }
              }}
              aria-invalid={invalidField === "interests" ? "true" : undefined}
              placeholder="Custom interest..."
              className="min-h-[44px] flex-1 rounded-xl border border-white/15 bg-[#0a1128]/70 px-3.5 py-2 text-base text-white placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
            />
            <button
              type="button"
              onClick={addCustomInterest}
              className="min-h-[44px] rounded-xl border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/15 hover:-translate-y-[1px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
            >
              Add
            </button>
          </div>
        </div>

        {/* Budget + Currency + Relationship */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="budget"
              className="text-sm font-medium text-slate-300"
            >
              Budget{" "}
              <span className="text-[#f5c542]" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={budgetRef}
              id="budget"
              name="budget"
              type="number"
              min="1"
              step="any"
              inputMode="decimal"
              required
              value={budget}
              onChange={(e) => {
                setBudget(e.target.value);
                if (invalidField === "budget") {
                  setInvalidField(null);
                  setError(null);
                }
              }}
              aria-invalid={invalidField === "budget" ? "true" : undefined}
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0a1128]/70 px-3.5 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
            />
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Budget presets"
            >
              {presets.map((preset) => {
                const isSelected = Number(budget) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setBudget(String(preset));
                      setError(null);
                      setInvalidField(null);
                    }}
                    className={`min-h-[36px] rounded-lg border px-2.5 py-1 text-sm font-medium transition-all duration-150 hover:-translate-y-[1px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542] ${
                      isSelected
                        ? "border-[#f5c542] bg-[#f5c542]/20 text-[#f5c542] ring-1 ring-[#f5c542]/60 shadow-[0_0_12px_rgba(245,197,66,0.3)] hover:shadow-[0_0_16px_rgba(245,197,66,0.45)]"
                        : "border-white/15 bg-white/5 text-slate-200 hover:border-white/35 hover:text-white hover:shadow-[0_0_10px_rgba(255,255,255,0.12)]"
                    }`}
                  >
                    {currencySymbol}
                    {preset.toLocaleString("en-US")}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="currency"
              className="text-sm font-medium text-slate-300"
            >
              Currency
            </label>
            <div className="relative">
              <select
                id="currency"
                name="currency"
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="appearance-none min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0a1128]/70 pl-3.5 pr-9 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542] cursor-pointer"
              >
                {CURRENCIES.map((c) => (
                  <option
                    key={c.code}
                    value={c.code}
                    className="bg-[#0a1128] text-white"
                  >
                    {c.label}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="relationship"
              className="text-sm font-medium text-slate-300"
            >
              Relationship
            </label>
            <div className="relative">
              <select
                id="relationship"
                name="relationship"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="appearance-none min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0a1128]/70 pl-3.5 pr-9 py-2 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542] cursor-pointer"
              >
                {RELATIONSHIPS.map((rel) => (
                  <option
                    key={rel.value}
                    value={rel.value}
                    className="bg-[#0a1128] text-white"
                  >
                    {rel.label}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="cta-shimmer relative overflow-hidden min-h-[48px] w-full rounded-xl border border-[#f5c542]/45 bg-gradient-to-r from-[#c8102e] via-[#b00d27] to-[#8b081d] px-6 py-2.5 text-base font-bold text-white shadow-lg shadow-[#c8102e]/30 hover:-translate-y-[1px] hover:border-[#f5c542] hover:shadow-[0_0_28px_rgba(245,197,66,0.5)] active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c542]"
        >
          {isSubmitting ? "Summoning..." : "Summon the Elves"}
        </button>
      </div>
    </form>
  );
}
