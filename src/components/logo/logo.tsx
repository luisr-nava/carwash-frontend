export default function Logo() {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="t1 d1"
    >
      <defs>
        <linearGradient
          id="g1"
          x1="40"
          y1="20"
          x2="140"
          y2="160"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodOpacity="0.15" />
        </filter>
      </defs>

      <path
        d="M90 18 C90 18 42 68 42 104 C42 130 63 152 90 152 C117 152 138 130 138 104 C138 68 90 18 90 18Z"
        fill="url(#g1)"
        filter="url(#shadow)"
      />

      <path
        d="M124 70 l6 -10 l6 10 l10 6 l-10 6 l-6 10 l-6 -10 l-10 -6 l10 -6z"
        fill="white"
        opacity="0.85"
      />

      <path
        d="M78 55 C60 82 60 118 88 130"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
