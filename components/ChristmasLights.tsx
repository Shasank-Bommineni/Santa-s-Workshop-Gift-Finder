import type { CSSProperties } from "react";

const BULBS = [
  { color: "#c8102e", glow: "rgba(200,16,46,0.85)" },   // cranberry
  { color: "#f5c542", glow: "rgba(245,197,66,0.85)" },  // gold
  { color: "#165b33", glow: "rgba(34,197,94,0.75)" },   // pine
  { color: "#38bdf8", glow: "rgba(56,189,248,0.85)" },  // ice blue
];

interface ChristmasLightsProps {
  count?: number;
  className?: string;
}

export function ChristmasLights({
  count = 20,
  className = "",
}: ChristmasLightsProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative w-full pt-0.5 pb-4 ${className}`}
    >
      {/* Wire */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-slate-400/50 to-transparent" />
      <div className="flex justify-between px-4 sm:px-7 -mt-[1px]">
        {Array.from({ length: count }, (_, idx) => {
          const bulb = BULBS[idx % BULBS.length];
          const style: CSSProperties & Record<string, string> = {
            backgroundColor: bulb.color,
            boxShadow: `0 0 10px 2px ${bulb.glow}`,
            "--bulb-duration": `${1.8 + (idx % 4) * 0.35}s`,
            "--bulb-delay": `${(idx % 5) * 0.28}s`,
          };
          return (
            <div key={idx} className="flex flex-col items-center">
              <span className="h-1.5 w-2 rounded-t-sm bg-slate-700" />
              <span
                style={style}
                className="bulb-twinkle h-3 w-2.5 rounded-b-full rounded-t-sm"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
