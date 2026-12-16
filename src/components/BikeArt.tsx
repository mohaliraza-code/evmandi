/** Drawn e-bike used when an ad has no photo yet (same style as the coming soon page). */
export function BikeArt({ label }: { label?: string }) {
  return (
    <div className="bikeart" role="img" aria-label={label || "Electric bike"}>
      <svg viewBox="0 0 420 270" aria-hidden="true">
        <defs>
          <linearGradient id="ba-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" /><stop offset=".55" stopColor="#E3E9E5" /><stop offset="1" stopColor="#9FAAA4" />
          </linearGradient>
          <symbol id="ba-wheel" viewBox="-50 -50 100 100">
            <circle r="40" fill="none" stroke="#161B18" strokeWidth="13" />
            <circle r="25" fill="#0F1311" stroke="#3A443E" strokeWidth="2" />
            <circle r="17" fill="none" stroke="#22A45D" strokeWidth="2.5" />
            <circle r="5.5" fill="#DDE5E0" />
          </symbol>
        </defs>
        <ellipse cx="212" cy="252" rx="170" ry="10" fill="#000" opacity=".25" />
        <use href="#ba-wheel" x="54" y="158" width="94" height="94" />
        <use href="#ba-wheel" x="274" y="158" width="94" height="94" />
        <line x1="300" y1="82" x2="321" y2="205" stroke="#3A443E" strokeWidth="9" strokeLinecap="round" />
        <path d="M50 172C50 136 80 118 128 116H232C252 116 260 129 256 147L248 180H152C142 162 122 152 100 154C80 156 64 165 58 180Z" fill="url(#ba-body)" />
        <path d="M66 162C108 142 196 138 250 142" fill="none" stroke="#22A45D" strokeWidth="3" strokeLinecap="round" />
        <rect x="140" y="174" width="134" height="12" rx="6" fill="#2A322D" />
        <path d="M248 182H272C286 142 298 102 307 66L288 60C277 100 262 142 248 182Z" fill="url(#ba-body)" />
        <path d="M104 116C112 98 210 95 234 110V116Z" fill="#0E1210" />
        <path d="M270 56 320 47" stroke="#E6ECE8" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="312" cy="72" rx="6.5" ry="9" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
