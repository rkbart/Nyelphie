import { Pin } from "@/components/icons";

export function MapIllustration() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-[#e9e2d3]">
      <svg
        viewBox="0 0 600 440"
        className="h-full w-full"
        role="img"
        aria-label="Illustrated map of the shop on Maginhawa Street in Sikatuna Village, Quezon City."
      >
        <rect width="600" height="440" fill="#ece6d8" />
        <g stroke="#dcd3c0" strokeWidth="1">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 55} y1="0" x2={i * 55 - 40} y2="440" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 55} x2="600" y2={i * 55 - 20} />
          ))}
        </g>
        <g fill="#e0d8c6">
          <rect x="40" y="55" width="90" height="60" rx="2" />
          <rect x="180" y="35" width="120" height="75" rx="2" />
          <rect x="170" y="150" width="80" height="55" rx="2" />
          <rect x="300" y="130" width="110" height="80" rx="2" />
          <rect x="450" y="70" width="100" height="70" rx="2" />
          <rect x="60" y="250" width="110" height="80" rx="2" />
          <rect x="230" y="270" width="90" height="60" rx="2" />
          <rect x="390" y="240" width="130" height="90" rx="2" />
          <rect x="440" y="360" width="110" height="50" rx="2" />
          <rect x="120" y="370" width="90" height="45" rx="2" />
        </g>
        <g stroke="#cfc5ae" strokeWidth="16" strokeLinecap="square" fill="none">
          <path d="M-20 200 H620" />
          <path d="M270 -20 V460" />
        </g>
        <g stroke="#fffdf8" strokeWidth="2" strokeDasharray="8 8" fill="none">
          <path d="M-20 200 H620" />
          <path d="M270 -20 V460" />
        </g>
        <path d="M0 340 Q160 300 300 340 T600 320" stroke="#a8c0a5" strokeWidth="10" fill="none" opacity=".7" />
        <text x="292" y="185" fill="#8f8b7a" fontSize="10" letterSpacing="2" fontFamily="sans-serif" transform="rotate(-90 292 185)">
          MAGINHAWA STREET
        </text>
        <g transform="translate(270 200)">
          <circle r="34" fill="#1f4a3c" opacity=".12" />
          <circle r="25" fill="#1f4a3c" />
          <g transform="translate(-9 -9)" color="#f2c14e">
            <Pin size={18} />
          </g>
          <circle cx="0" cy="0" r="40" fill="none" stroke="#4e7c63" strokeWidth="1" strokeDasharray="3 5" />
        </g>
        <g transform="translate(300 228)">
          <rect x="0" y="0" width="184" height="46" rx="8" fill="#fffdf8" stroke="#dfd1b9" />
          <text x="12" y="19" fontSize="10" fontFamily="sans-serif" fill="#4e7c63" letterSpacing="1.5">
            NYELPHIE PET SUPPLIES
          </text>
          <text x="12" y="34" fontSize="9" fontFamily="sans-serif" fill="#3f5147">
            Sikatuna Village, Quezon City
          </text>
        </g>
        <text x="20" y="424" fontSize="9" fontFamily="sans-serif" fill="#87836f">
          Maginhawa Street, Sikatuna Village
        </text>
      </svg>
    </div>
  );
}
