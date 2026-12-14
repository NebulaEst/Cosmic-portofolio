"use client";

export default function ProjectVisual({ theme = "nebula-grid", title = "" }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-abyss border-b border-cosmos/20">
      <div
        className="absolute inset-0"
        style={{
          background:
            theme === "nebula-grid"
              ? "radial-gradient(circle at 70% 30%, rgba(196,124,214,0.32), transparent 55%), radial-gradient(circle at 20% 80%, rgba(70,40,109,0.75), #02273B 80%)"
              : theme === "holographic-lens"
              ? "radial-gradient(circle at 30% 35%, rgba(99,130,196,0.4), transparent 55%), radial-gradient(circle at 80% 75%, rgba(196,124,214,0.28), #02273B 85%)"
              : theme === "modular-prism"
              ? "radial-gradient(circle at 50% 25%, rgba(196,124,214,0.28), transparent 58%), radial-gradient(circle at 25% 70%, rgba(70,40,109,0.8), #02273B 85%)"
              : "radial-gradient(circle at 65% 55%, rgba(99,130,196,0.35), transparent 58%), radial-gradient(circle at 25% 25%, rgba(70,40,109,0.72), #02273B 85%)",
        }}
      />

      {theme === "nebula-grid" && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-label={title}>
          <defs>
            <linearGradient id="ng1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C47CD6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#6382C4" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <g stroke="#6382C4" strokeOpacity="0.22" strokeWidth="1">
            <line x1="0" y1="56" x2="400" y2="56" />
            <line x1="0" y1="112" x2="400" y2="112" />
            <line x1="0" y1="168" x2="400" y2="168" />
            <line x1="100" y1="0" x2="100" y2="225" />
            <line x1="200" y1="0" x2="200" y2="225" />
            <line x1="300" y1="0" x2="300" y2="225" />
          </g>
          <path d="M110 112 L200 62 L290 112 L200 162 Z" fill="#46286D" fillOpacity="0.65" stroke="url(#ng1)" strokeWidth="1.5" />
          <circle cx="110" cy="112" r="14" fill="#123348" stroke="#C47CD6" strokeWidth="1.5" />
          <circle cx="200" cy="62" r="14" fill="#123348" stroke="#6382C4" strokeWidth="1.5" />
          <circle cx="290" cy="112" r="14" fill="#123348" stroke="#C47CD6" strokeWidth="1.5" />
          <circle cx="200" cy="162" r="14" fill="#123348" stroke="#EBF7FF" strokeWidth="1.5" />
          <circle cx="200" cy="112" r="6" fill="#C47CD6" />
        </svg>
      )}

      {theme === "holographic-lens" && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-label={title}>
          <circle cx="200" cy="112" r="74" stroke="#6382C4" strokeOpacity="0.4" strokeDasharray="6 6" fill="none" />
          <circle cx="200" cy="112" r="52" stroke="#C47CD6" strokeOpacity="0.7" strokeWidth="1.5" fill="#46286D" fillOpacity="0.35" />
          <circle cx="200" cy="112" r="24" stroke="#EBF7FF" strokeOpacity="0.8" strokeWidth="1.5" fill="#02273B" />
          <circle cx="200" cy="112" r="7" fill="#C47CD6" />
          <line x1="70" y1="112" x2="120" y2="112" stroke="#6382C4" strokeWidth="1.5" />
          <line x1="280" y1="112" x2="330" y2="112" stroke="#6382C4" strokeWidth="1.5" />
        </svg>
      )}

      {theme === "modular-prism" && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-label={title}>
          <rect x="92" y="54" width="66" height="116" rx="12" fill="#123348" fillOpacity="0.85" stroke="#6382C4" strokeWidth="1.5" />
          <rect x="167" y="42" width="66" height="140" rx="12" fill="#46286D" fillOpacity="0.75" stroke="#C47CD6" strokeWidth="1.5" />
          <rect x="242" y="64" width="66" height="106" rx="12" fill="#123348" fillOpacity="0.85" stroke="#6382C4" strokeWidth="1.5" />
          <circle cx="200" cy="112" r="10" fill="#C47CD6" />
        </svg>
      )}

      {theme === "archive-monolith" && (
        <svg viewBox="0 0 400 225" className="relative w-full h-full" aria-label={title}>
          <ellipse cx="200" cy="112" rx="116" ry="44" transform="rotate(-14 200 112)" stroke="#6382C4" strokeOpacity="0.45" fill="none" />
          <rect x="135" y="58" width="42" height="108" rx="8" fill="#123348" stroke="#6382C4" strokeWidth="1.5" />
          <rect x="184" y="44" width="46" height="128" rx="8" fill="#46286D" stroke="#C47CD6" strokeWidth="1.5" />
          <rect x="237" y="68" width="38" height="96" rx="8" fill="#123348" stroke="#EBE2ED" strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}
