interface ElfSvgProps {
  className?: string;
  animateIdle?: boolean;
}

export function SentimentalElf({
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
        fill="#831843"
        stroke="#f472b6"
        strokeWidth="2.2"
      />
      <g
        className={animateIdle ? "animate-elf-glance" : undefined}
        style={{ "--glance-deg": "-4deg", "--glance-duration": "6.2s", "--glance-delay": "0.8s" } as React.CSSProperties}
      >
        {/* Pointy ears */}
        <path d="M12 31L5 25L13 37Z" fill="#fde68a" />
        <path d="M52 31L59 25L51 37Z" fill="#fde68a" />
        {/* Head */}
        <circle cx="32" cy="35" r="15" fill="#fef3c7" />
        {/* Pink cozy hat */}
        <path d="M16 26C19 9 35 6 46 13L49 26H16Z" fill="#db2777" />
        <rect x="14" y="24" width="36" height="5" rx="2.5" fill="#fce7f3" />
        <circle cx="46" cy="13" r="3" fill="#fbcfe8" />
        {/* Eyes + Blink */}
        <g
          className={animateIdle ? "animate-elf-blink" : undefined}
          style={{ "--blink-duration": "3.8s", "--blink-delay": "1.1s" } as React.CSSProperties}
        >
          <circle cx="25.5" cy="34" r="2.3" fill="#1e293b" />
          <circle cx="38.5" cy="34" r="2.3" fill="#1e293b" />
          <circle cx="26.2" cy="33.2" r="0.8" fill="#ffffff" />
          <circle cx="39.2" cy="33.2" r="0.8" fill="#ffffff" />
        </g>
        {/* Teardrop */}
        <path
          d="M22.5 37.5C21 39.8 21 41.5 22.5 41.5C24 41.5 24 39.8 22.5 37.5Z"
          fill="#38bdf8"
        />
        {/* Rosy cheeks */}
        <circle cx="21" cy="39" r="2.6" fill="#f472b6" fillOpacity="0.45" />
        <circle cx="43" cy="39" r="2.6" fill="#f472b6" fillOpacity="0.45" />
        {/* Warm smile */}
        <path
          d="M27 42.5C29.5 45.5 34.5 45.5 37 42.5"
          stroke="#78350f"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      {/* Heart Accent */}
      <path
        d="M50 45C50 43.2 48.4 42 46.8 42C45.7 42 44.8 42.6 44.3 43.4C43.8 42.6 42.9 42 41.8 42C40.2 42 38.6 43.2 38.6 45C38.6 47.8 44.3 51.5 44.3 51.5C44.3 51.5 50 47.8 50 45Z"
        fill="#f43f5e"
        stroke="#ffe4e6"
        strokeWidth="1"
      />
    </svg>
  );
}
