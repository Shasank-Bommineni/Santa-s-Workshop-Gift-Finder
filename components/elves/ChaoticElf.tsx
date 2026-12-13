interface ElfSvgProps {
  className?: string;
  animateIdle?: boolean;
}

export function ChaoticElf({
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
        fill="#7c2d12"
        stroke="#fb923c"
        strokeWidth="2.2"
      />
      <g
        className={animateIdle ? "animate-elf-glance" : undefined}
        style={{ "--glance-deg": "-6deg", "--glance-duration": "4.8s", "--glance-delay": "0.3s" } as React.CSSProperties}
      >
        {/* Pointy ears */}
        <path d="M12 31L4 23L13 37Z" fill="#fde68a" />
        <path d="M52 31L60 23L51 37Z" fill="#fde68a" />
        {/* Wild spiky hair */}
        <path
          d="M15 28L12 21L19 23L22 17L28 22L34 16L38 22L45 18L44 25L51 22L48 29"
          fill="#facc15"
          stroke="#ca8a04"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Head */}
        <circle cx="32" cy="35" r="15" fill="#fef3c7" />
        {/* Crooked orange hat */}
        <path d="M14 27L22 7L38 15L49 25H14Z" fill="#ea580c" />
        <rect x="13" y="23.5" width="38" height="4.8" rx="2.4" fill="#fed7aa" />
        <circle cx="22" cy="7" r="3.2" fill="#fde047" />
        {/* Spiral Eyes */}
        <g
          className={animateIdle ? "animate-elf-blink" : undefined}
          style={{ "--blink-duration": "5.2s", "--blink-delay": "1.7s" } as React.CSSProperties}
        >
          <circle cx="25" cy="34" r="4" stroke="#1e293b" strokeWidth="1.6" />
          <path d="M25 34C25 32.8 26.5 32.8 26.5 34C26.5 35.5 23.5 35.5 23.5 33.8" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="39" cy="34" r="4" stroke="#1e293b" strokeWidth="1.6" />
          <path d="M39 34C39 32.8 40.5 32.8 40.5 34C40.5 35.5 37.5 35.5 37.5 33.8" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />
        </g>
        {/* Big gremlin grin */}
        <path
          d="M24 41.5C28 47 36 47 40 41.5Z"
          fill="#ffffff"
          stroke="#78350f"
          strokeWidth="1.6"
        />
      </g>
    </svg>
  );
}
