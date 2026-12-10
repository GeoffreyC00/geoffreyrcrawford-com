/** Original educational diagram: airtime over a hill (not a copyrighted asset). */

export function AirtimeDiagram({ animate }: { animate: boolean }) {
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a2118" />
          <stop offset="100%" stopColor="#14110e" />
        </linearGradient>
        <marker
          id="arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="#f0c45c" />
        </marker>
      </defs>
      <rect width="640" height="400" fill="url(#sky)" />
      <text x="24" y="36" fill="#f0c45c" fontSize="13" letterSpacing="2">
        AIRTIME · SIMPLE PHYSICS
      </text>

      {/* hill track */}
      <path
        d="M40 300 C160 300 220 120 320 120 C420 120 480 300 600 300"
        fill="none"
        stroke="#8a8478"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M40 312 C160 312 220 132 320 132 C420 132 480 312 600 312"
        fill="none"
        stroke="#5c3d24"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* train on crest */}
      <g transform="translate(292 88)">
        <rect
          x="0"
          y="0"
          width="56"
          height="28"
          rx="6"
          fill="#d4a017"
          stroke="#f6efe2"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="30" r="5" fill="#2a2118" />
        <circle cx="44" cy="30" r="5" fill="#2a2118" />
        {/* rider lift cue */}
        <circle cx="28" cy={animate ? -8 : 8} r="7" fill="#f6efe2" />
      </g>

      {/* gravity arrow */}
      <line
        x1="320"
        y1="170"
        x2="320"
        y2="250"
        stroke="#f0c45c"
        strokeWidth="2.5"
        markerEnd="url(#arrow)"
      />
      <text x="332" y="220" fill="#cbbfaa" fontSize="12">
        Gravity ↓
      </text>

      {/* seat force note */}
      <text x="24" y="360" fill="#cbbfaa" fontSize="13">
        Over the crest, the seat supports you less → you feel lighter.
      </text>
      <text x="24" y="382" fill="#8a8478" fontSize="11">
        Not zero gravity — just reduced normal force. Still fun.
      </text>
    </svg>
  );
}
