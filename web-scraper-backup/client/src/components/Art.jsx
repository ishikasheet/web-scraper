export function LogoMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#12372a" />
      <circle cx="14" cy="14" r="6" fill="none" stroke="#f6f1e7" strokeWidth="2.4" />
      <path d="M19 19l6 6" stroke="#e8743b" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// Hero illustration: a web page being "read" by a magnifier, pulling out data chips.
export function HeroArt() {
  return (
    <svg viewBox="0 0 420 320" className="hero-art" role="img" aria-label="A web page being scanned for data">
      <rect x="20" y="30" width="300" height="220" rx="14" fill="#fffdf7" stroke="#12372a" strokeWidth="3" />
      <path d="M20 44a14 14 0 0 1 14-14h272a14 14 0 0 1 14 14v22H20z" fill="#12372a" />
      <circle cx="40" cy="48" r="5" fill="#e8743b" />
      <circle cx="58" cy="48" r="5" fill="#f2c14e" />
      <circle cx="76" cy="48" r="5" fill="#7fb685" />
      <rect x="100" y="41" width="190" height="14" rx="7" fill="#f6f1e7" />
      <rect x="40" y="88" width="120" height="16" rx="4" fill="#12372a" />
      <rect x="40" y="116" width="240" height="8" rx="4" fill="#d9d1bf" />
      <rect x="40" y="134" width="210" height="8" rx="4" fill="#d9d1bf" />
      <rect x="40" y="160" width="70" height="56" rx="6" fill="#efe7d3" />
      <rect x="122" y="160" width="70" height="56" rx="6" fill="#efe7d3" />
      <rect x="204" y="160" width="76" height="56" rx="6" fill="#efe7d3" />
      <rect x="48" y="196" width="40" height="6" rx="3" fill="#e8743b" />
      <rect x="130" y="196" width="40" height="6" rx="3" fill="#e8743b" />
      <rect x="212" y="196" width="40" height="6" rx="3" fill="#e8743b" />
      <circle cx="262" cy="170" r="52" fill="rgba(232,116,59,0.12)" stroke="#e8743b" strokeWidth="6" />
      <path d="M300 208l54 54" stroke="#e8743b" strokeWidth="12" strokeLinecap="round" />
      <g fontFamily="ui-monospace, Menlo, monospace" fontSize="13" fontWeight="700">
        <rect x="322" y="56" width="84" height="28" rx="14" fill="#12372a" />
        <text x="338" y="75" fill="#f6f1e7">&lt;h1&gt;</text>
        <rect x="334" y="96" width="76" height="28" rx="14" fill="#e8743b" />
        <text x="350" y="115" fill="#fffdf7">&lt;a&gt;</text>
        <rect x="322" y="136" width="90" height="28" rx="14" fill="#f2c14e" />
        <text x="336" y="155" fill="#12372a">title</text>
      </g>
      <path d="M312 70 q-14 20 -36 62M322 110 q-18 14 -40 36M318 150 q-8 4 -22 8" stroke="#12372a" strokeWidth="2" strokeDasharray="4 5" fill="none" />
    </svg>
  );
}
