import type { ElfType } from "./schema";

export interface ElfStyleMeta {
  name: string;
  tagline: string;
  bubbleClasses: string;
  badgeClasses: string;
  nameClasses: string;
  ringClasses: string;
  dotColor: string;
}

export const ELF_META: Record<ElfType, ElfStyleMeta> = {
  practical: {
    name: "Practical Elf",
    tagline: "Spreadsheet Tactician",
    bubbleClasses:
      "border-sky-400/35 bg-sky-950/65 text-sky-50 shadow-sky-950/40",
    badgeClasses: "bg-sky-500/20 text-sky-200 border-sky-400/30",
    nameClasses: "text-sky-300",
    ringClasses: "ring-sky-400/60 border-sky-400/60",
    dotColor: "bg-sky-400",
  },
  sentimental: {
    name: "Sentimental Elf",
    tagline: "Memory Keeper",
    bubbleClasses:
      "border-pink-400/35 bg-pink-950/65 text-pink-50 shadow-pink-950/40",
    badgeClasses: "bg-pink-500/20 text-pink-200 border-pink-400/30",
    nameClasses: "text-pink-300",
    ringClasses: "ring-pink-400/60 border-pink-400/60",
    dotColor: "bg-pink-400",
  },
  chaotic: {
    name: "Chaotic Elf",
    tagline: "Workshop Gremlin",
    bubbleClasses:
      "border-orange-400/40 bg-orange-950/65 text-orange-50 shadow-orange-950/40",
    badgeClasses: "bg-orange-500/20 text-orange-200 border-orange-400/30",
    nameClasses: "text-orange-300",
    ringClasses: "ring-orange-400/60 border-orange-400/60",
    dotColor: "bg-orange-400",
  },
};

export function formatPrice(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export function getGiftSearchUrl(giftName: string): string {
  return `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(giftName)}`;
}
