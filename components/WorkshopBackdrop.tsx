export function WorkshopBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left hanging ornament */}
      <svg
        viewBox="0 0 80 150"
        className="hidden md:block absolute top-0 left-4 lg:left-10 w-16 lg:w-20 opacity-75"
        fill="none"
      >
        <line x1="40" y1="0" x2="40" y2="56" stroke="#f5c542" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="33" y="54" width="14" height="8" rx="2" fill="#f5c542" />
        <circle cx="40" cy="88" r="26" fill="#c8102e" fillOpacity="0.85" stroke="#f5c542" strokeOpacity="0.6" strokeWidth="1.5" />
        <path d="M22 86H58" stroke="#f5c542" strokeOpacity="0.65" strokeWidth="2" />
        <circle cx="31" cy="77" r="4" fill="#ffffff" fillOpacity="0.25" />
      </svg>

      {/* Top-right hanging ornament */}
      <svg
        viewBox="0 0 80 170"
        className="hidden md:block absolute top-0 right-4 lg:right-10 w-16 lg:w-20 opacity-75"
        fill="none"
      >
        <line x1="40" y1="0" x2="40" y2="72" stroke="#f5c542" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="33" y="70" width="14" height="8" rx="2" fill="#f5c542" />
        <circle cx="40" cy="102" r="24" fill="#165b33" fillOpacity="0.9" stroke="#f5c542" strokeOpacity="0.65" strokeWidth="1.5" />
        <path d="M27 102L40 90L53 102L40 114Z" stroke="#f5c542" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="32" cy="92" r="3.5" fill="#ffffff" fillOpacity="0.25" />
      </svg>

      {/* Faint North Pole workshop & pine silhouette along bottom */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-24 sm:h-32 opacity-35"
        fill="none"
      >
        {/* Distant pine trees & workshop cabins */}
        <path
          d="M0 160V130L35 90L70 130L95 95L130 135V120H185V96L215 72L245 96V135H320L350 85L380 135H1050L1080 82L1110 135H1175V100L1215 70L1255 100V135L1300 92L1340 135L1385 88L1425 135L1440 120V160H0Z"
          fill="#060b19"
        />
        {/* Warm tiny workshop window glows */}
        <rect x="198" y="106" width="12" height="14" rx="2" fill="#f5c542" fillOpacity="0.45" />
        <rect x="218" y="106" width="12" height="14" rx="2" fill="#f5c542" fillOpacity="0.45" />
        <rect x="1200" y="108" width="12" height="14" rx="2" fill="#f5c542" fillOpacity="0.45" />
        <rect x="1220" y="108" width="12" height="14" rx="2" fill="#f5c542" fillOpacity="0.45" />
      </svg>
    </div>
  );
}
