import type { GiftFinderResponse } from "./schema";

export const DEMO_RECIPIENT = {
  name: "Maya",
  interests: ["Gaming", "Baking", "K-pop"],
  budget: 40,
  currency: "USD" as const,
  relationship: "sibling",
};

export const FALLBACK_RESPONSE: GiftFinderResponse = {
  recipientSummary:
    "Maya is a creative 16-year-old who loves late-night gaming sessions, weekend baking experiments, and collecting K-pop merch.",
  gifts: [
    {
      id: "g1",
      name: "Silicone Macaron & Cookie Baking Mat Set",
      approxPrice: 22,
      whyItFits:
        "Reusable non-stick baking mats with macaron guides for effortless, Instagram-worthy batches.",
    },
    {
      id: "g2",
      name: "RGB XL Gaming Desk Mat",
      approxPrice: 28,
      whyItFits:
        "Upgrades her gaming desk with customizable LED edges while keeping keyboard and mouse gliding smoothly.",
    },
    {
      id: "g3",
      name: "K-Pop Photocard Binder & Holo Sleeves Kit",
      approxPrice: 19,
      whyItFits:
        "A pastel collector's binder with holographic sleeves to protect and show off her favorite bias photocards.",
    },
    {
      id: "g4",
      name: "Glow-in-the-Dark Boba & Lightstick Keychain Set",
      approxPrice: 34,
      whyItFits:
        "Over-the-top concert and gamer desk flair she can clip onto her backpack or headset stand.",
    },
  ],
  debate: [
    {
      elf: "practical",
      text: "Statistically, the Silicone Baking Mat Set delivers 4.2x more cookies per dollar than anything else on this table. It is dishwasher-safe, reusable for years, and leaves $18 in the budget.",
      backsGiftId: "g1",
    },
    {
      elf: "sentimental",
      text: "Ugh, Practical Elf, you can't measure love in cookies per dollar—*sniff*—though homemade macarons DO make me cry! Still, the K-Pop Photocard Binder holds her actual treasured memories, and that is priceless.",
      backsGiftId: "g3",
    },
    {
      elf: "chaotic",
      text: "BORING! Put down the spreadsheet and the tissues! She needs the RGB XL Gaming Desk Mat so her room GLOWS FROM SPACE at 2 AM!",
      backsGiftId: "g2",
    },
    {
      elf: "practical",
      text: "An RGB mat only glows, Chaotic Elf—it does not bake a single macaron or organize anything. Per unit of joy, the baking mats win on utility alone.",
      backsGiftId: "g1",
    },
    {
      elf: "chaotic",
      text: "Fine, what about the Glow-in-the-Dark Boba & Lightstick Keychain Set?! IT'S TINY, IT'S BRIGHT, ZERO PRACTICAL VALUE, 100% VIBES!",
      backsGiftId: "g4",
    },
    {
      elf: "sentimental",
      text: "Please stop yelling, Chaotic—you're startling the reindeer—*sobs softly*. Every time Maya flips through that Photocard Binder, she'll remember who supported her favorite fandom.",
      backsGiftId: "g3",
    },
    {
      elf: "practical",
      text: "I hate to admit it, Sentimental Elf, but at $19 the Photocard Binder actually has an exceptional cost-to-happiness ratio. Plus it protects paper assets from wear and tear.",
      backsGiftId: "g3",
    },
    {
      elf: "chaotic",
      text: "WAIT—did Practical Elf just agree with Sentimental Elf?! Call the sleigh paramedics, the North Pole is freezing over!",
      backsGiftId: null,
    },
  ],
  santa: {
    pickGiftId: "g3",
    reason:
      "Ho ho ho, I'm siding with Sentimental Elf on the K-Pop Photocard Binder & Holo Sleeves Kit—it's thoughtful, keeps her favorite memories safe, and even Practical Elf's spreadsheet approved the price. Sorry, Chaotic Elf, no glowing space-beacon desk mats tonight!",
    elfHeSidedWith: "sentimental",
  },
  fromFallback: true,
};
