interface ElfSvgProps {
  className?: string;
  animateIdle?: boolean;
}

export function PracticalElf({
  className = "w-12 h-12",
  animateIdle = false,
}: ElfSvgProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="#0c4a6e"
        stroke="#38bdf8"
        strokeWidth="2.2"
      />
      <g
        className={animateIdle ? "animate-elf-glance" : undefined}
        style={{ "--glance-deg": "5deg", "--glance-duration": "5.6s" } as React.CSSProperties}
      >
        {/* Pointy ears */}
        <path d="M12 31L5 25L13 37Z" fill="#fde68a" />
        <path d="M52 31L59 25L51 37Z" fill="#fde68a" />
        {/* Head */}
        <circle cx="32" cy="35" r="15" fill="#fef3c7" />
        {/* Blue Elf Hat */}
        <path d="M16 26C20 10 34 6 44 12L49 26H16Z" fill="#0284c7" />
        <rect x="14" y="24" width="36" height="5" rx="2.5" fill="#e0f2fe" />
        <circle cx="45" cy="12" r="3" fill="#bae6fd" />
        {/* Round Glasses + Blinking Eyes */}
        <g
          className={animateIdle ? "animate-elf-blink" : undefined}
          style={{ "--blink-duration": "4.2s", "--blink-delay": "0.5s" } as React.CSSProperties}
        >
          <circle cx="25" cy="34" r="4.5" stroke="#0f172a" strokeWidth="2" fill="#e0f2fe" fillOpacity="0.45" />
          <circle cx="39" cy="34" r="4.5" stroke="#0f172a" strokeWidth="2" fill="#e0f2fe" fillOpacity="0.45" />
          <circle cx="25.5" cy="34" r="1.6" fill="#0f172a" />
          <circle cx="39.5" cy="34" r="1.6" fill="#0f172a" />
          <line x1="29.5" y1="34" x2="34.5" y2="34" stroke="#0f172a" strokeWidth="2" />
        </g>
        {/* Dry straight mouth */}
        <line x1="27" y1="43" x2="37" y2="43" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Tiny Clipboard */}
      <g transform="translate(42, 40)">
        <rect x="0" y="2" width="13" height="16" rx="2" fill="#b45309" stroke="#fde68a" strokeWidth="1" />
        <rect x="2" y="4" width="9" height="12" rx="1" fill="#f8fafc" />
        <rect x="4" y="0" width="5" height="3" rx="1" fill="#94a3b8" />
        <line x1="3.5" y1="7.5" x2="9.5" y2="7.5" stroke="#0284c7" strokeWidth="1.2" />
        <line x1="3.5" y1="10.5" x2="8.5" y2="10.5" stroke="#64748b" strokeWidth="1.2" />
        <line x1="3.5" y1="13.5" x2="9" y2="13.5" stroke="#64748b" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
